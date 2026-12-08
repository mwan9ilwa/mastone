import "server-only";
import { createClient, type Client } from "@libsql/client";

let client: Client | undefined;
let initialized = false;

/** Env values pasted into a host's dashboard often pick up whitespace or the quotes from a .env file. */
const envValue = (name: string) => process.env[name]?.trim().replace(/^(["'])(.*)\1$/, "$2") || undefined;

const SCHEMA_STATEMENTS = [
  "CREATE TABLE IF NOT EXISTS content (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, content_type TEXT NOT NULL, data BLOB NOT NULL, created_at INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS admin_sessions (id TEXT PRIMARY KEY, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, reset_at INTEGER NOT NULL, locked_until INTEGER NOT NULL)",
];

/**
 * libSQL works the same on Vercel (Node) and Cloudflare Workers (HTTP). Point TURSO_DATABASE_URL at a Turso
 * database in production; locally it falls back to a SQLite file so the dashboard works with no setup.
 */
export async function db() {
  const configuredUrl = envValue("TURSO_DATABASE_URL");
  if (!configuredUrl && process.env.VERCEL === "1") {
    throw new Error(
      "TURSO_DATABASE_URL is not set. Configure TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in Vercel Project Settings → Environment Variables."
    );
  }
  const url = configuredUrl ?? "file:local.db";
  const authToken = envValue("TURSO_AUTH_TOKEN");
  const activeClient = (client ??= createClient({ url, authToken }));

  if (!initialized) {
    try {
      await activeClient.batch(SCHEMA_STATEMENTS, "write");
      initialized = true;
    } catch (err) {
      client = undefined;
      initialized = false;
      const diagnostic = await describeConnectionError(url, authToken, err);
      console.error("[db]", diagnostic, err);
      throw new Error("Database connection failed. Check server logs and database environment variables.", { cause: err });
    }
  }

  return activeClient;
}

/** The libSQL client drops the server's response body, which is what actually says what's wrong. Fetch it once for server logs. */
async function describeConnectionError(url: string, authToken: string | undefined, err: unknown) {
  const original = err instanceof Error ? err.message : String(err);
  if (url.startsWith("file:")) return `Could not open the local database (${url}): ${original}`;

  let host = url;
  let detail = original;
  try {
    const endpoint = new URL(url.replace(/^libsql:/, "https:"));
    host = endpoint.host;
    const res = await fetch(new URL("/v2/pipeline", endpoint), {
      method: "POST",
      signal: AbortSignal.timeout(3000),
      headers: { "Content-Type": "application/json", ...(authToken && { Authorization: `Bearer ${authToken}` }) },
      body: JSON.stringify({ requests: [{ type: "execute", stmt: { sql: "SELECT 1" } }, { type: "close" }] }),
    });
    if (!res.ok) detail = `HTTP ${res.status}: ${(await res.text()).slice(0, 300) || res.statusText}`;
  } catch {
    // Keep the original message if the diagnostic request itself fails or times out.
  }
  return [
    `Could not connect to the Turso database at ${host} (${detail}).`,
    `Check TURSO_DATABASE_URL (libsql://<db>-<org>.turso.io) and TURSO_AUTH_TOKEN (from \`turso db tokens create <db>\`)`,
    `are set for this environment${authToken ? "" : " — no auth token is set"}.`,
  ].join(" ");
}
