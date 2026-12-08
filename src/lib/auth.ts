import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { db } from "@/lib/db";

const COOKIE = "mastone_admin";
const COOKIE_PATH = "/admin";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const IP_MAX_ATTEMPTS = 5;
const GLOBAL_MAX_ATTEMPTS = 30;

// Web Crypto rather than node:crypto, so this runs unchanged on Node (Vercel) and Cloudflare Workers.
const encoder = new TextEncoder();

function env(name: "ADMIN_PASSWORD" | "SESSION_SECRET") {
  const value = process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2");
  if (!value) throw new Error(`${name} is not set. Add it to .env.local (dev) or your host's environment variables.`);
  return value;
}

/** HMAC key dedicated to constant-time password verification. */
function passwordHmacKey() {
  return crypto.subtle.importKey("raw", encoder.encode(env("SESSION_SECRET")), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

/**
 * Domain-separated HMAC key bound to both SESSION_SECRET and ADMIN_PASSWORD,
 * so rotating ADMIN_PASSWORD immediately invalidates all previously issued cookies.
 */
async function sessionHmacKey() {
  const material = await crypto.subtle.digest("SHA-256", encoder.encode(`session-key:${env("SESSION_SECRET")}\0${env("ADMIN_PASSWORD")}`));
  return crypto.subtle.importKey("raw", material, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

const toBase64Url = (buf: ArrayBuffer | Uint8Array) => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

function fromBase64Url(s: string) {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

const cookieBase = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
});

/** Constant-time password check: compare domain-separated HMACs instead of raw strings. */
export async function checkPassword(input: string) {
  const key = await passwordHmacKey();
  const expected = await crypto.subtle.sign("HMAC", key, encoder.encode(`pw:${env("ADMIN_PASSWORD")}`));
  return crypto.subtle.verify("HMAC", key, expected, encoder.encode(`pw:${input}`));
}

/** Hashes the caller's IP with SESSION_SECRET so rate-limiting keys never store raw IP addresses. */
async function clientRateKey() {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || h.get("x-real-ip")?.trim() || h.get("cf-connecting-ip")?.trim() || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`ip:${env("SESSION_SECRET")}:${ip}`));
  return `ip:${toBase64Url(digest).slice(0, 24)}`;
}

/** Returns remaining lockout seconds if either this client or the global login bucket is throttled. */
export async function getLoginLockoutSeconds(): Promise<number> {
  const now = Date.now();
  const ipKey = await clientRateKey();
  const { rows } = await (await db()).execute({
    sql: "SELECT locked_until FROM login_attempts WHERE key IN (?, 'global') AND locked_until > ?",
    args: [ipKey, now],
  });
  if (!rows.length) return 0;
  const maxUntil = Math.max(...rows.map((r) => Number(r.locked_until)));
  return Math.max(1, Math.ceil((maxUntil - now) / 1000));
}

async function incrementBucket(key: string, maxAttempts: number, now: number) {
  const client = await db();
  const { rows } = await client.execute({
    sql: "SELECT count, reset_at, locked_until FROM login_attempts WHERE key = ?",
    args: [key],
  });
  const row = rows[0];
  const expired = !row || Number(row.reset_at) <= now;
  const nextCount = expired ? 1 : Number(row.count) + 1;
  const resetAt = expired ? now + RATE_WINDOW_MS : Number(row.reset_at);
  const lockedUntil = nextCount >= maxAttempts ? now + RATE_WINDOW_MS : Math.max(0, Number(row?.locked_until ?? 0));

  await client.execute({
    sql: `INSERT INTO login_attempts (key, count, reset_at, locked_until) VALUES (?, ?, ?, ?)
          ON CONFLICT(key) DO UPDATE SET count = excluded.count, reset_at = excluded.reset_at, locked_until = excluded.locked_until`,
    args: [key, nextCount, resetAt, lockedUntil],
  });
  return lockedUntil > now ? Math.ceil((lockedUntil - now) / 1000) : 0;
}

/** Records a failed login attempt for the caller IP and global bucket; returns lockout seconds if triggered. */
export async function recordLoginFailure(): Promise<number> {
  const now = Date.now();
  const ipKey = await clientRateKey();
  const [ipLock, globalLock] = await Promise.all([
    incrementBucket(ipKey, IP_MAX_ATTEMPTS, now),
    incrementBucket("global", GLOBAL_MAX_ATTEMPTS, now),
  ]);
  return Math.max(ipLock, globalLock);
}

/** Clears this client's rate-limit record on successful login and opportunistically prunes stale rows. */
export async function clearLoginFailures() {
  const now = Date.now();
  const ipKey = await clientRateKey();
  const client = await db();
  await client.batch(
    [
      { sql: "DELETE FROM login_attempts WHERE key = ?", args: [ipKey] },
      { sql: "DELETE FROM login_attempts WHERE reset_at <= ? AND locked_until <= ?", args: [now, now] },
    ],
    "write"
  );
}

export async function createSession() {
  const now = Date.now();
  const expires = now + MAX_AGE * 1000;
  const sid = toBase64Url(crypto.getRandomValues(new Uint8Array(24)));
  const client = await db();
  await client.batch(
    [
      { sql: "INSERT INTO admin_sessions (id, expires_at, created_at) VALUES (?, ?, ?)", args: [sid, expires, now] },
      { sql: "DELETE FROM admin_sessions WHERE expires_at <= ?", args: [now] },
    ],
    "write"
  );

  const payload = `${sid}.${expires}`;
  const sig = await crypto.subtle.sign("HMAC", await sessionHmacKey(), encoder.encode(`session:${payload}`));
  const store = await cookies();
  // Clear any legacy root-scoped cookie so browsers never send duplicate mastone_admin cookies.
  store.set(COOKIE, "", { ...cookieBase(), path: "/", maxAge: 0 });
  store.set(COOKIE, `${payload}.${toBase64Url(sig)}`, {
    ...cookieBase(),
    path: COOKIE_PATH,
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  const parts = token?.split(".") ?? [];
  if (parts.length === 3 && parts[0]) {
    try {
      await (await db()).execute({ sql: "DELETE FROM admin_sessions WHERE id = ?", args: [parts[0]] });
    } catch {
      // Still expire the browser cookies even if the DB delete fails.
    }
  }
  store.set(COOKIE, "", { ...cookieBase(), path: COOKIE_PATH, maxAge: 0 });
  store.set(COOKIE, "", { ...cookieBase(), path: "/", maxAge: 0 });
}

export async function isAdmin() {
  // The expiry check reads the clock, which Cache Components only allows at request time.
  await connection();
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [sid, expiresStr, sig] = parts;
  if (!sid || !/^\d+$/.test(expiresStr) || !sig) return false;

  const expires = Number(expiresStr);
  const now = Date.now();
  if (!Number.isSafeInteger(expires) || expires <= now) return false;

  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await sessionHmacKey(),
      fromBase64Url(sig),
      encoder.encode(`session:${sid}.${expiresStr}`)
    );
    if (!valid) return false;

    const { rows } = await (await db()).execute({
      sql: "SELECT 1 FROM admin_sessions WHERE id = ? AND expires_at > ?",
      args: [sid, now],
    });
    return rows.length > 0;
  } catch {
    return false;
  }
}

/** Call at the top of every admin page and Server Action; UI checks alone don't protect data. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
