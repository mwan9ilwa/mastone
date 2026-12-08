"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkPassword,
  clearLoginFailures,
  createSession,
  destroySession,
  getLoginLockoutSeconds,
  recordLoginFailure,
  requireAdmin,
} from "@/lib/auth";
import { db } from "@/lib/db";
import { CONTENT_TAG, resetSection, writeSection } from "@/lib/content/store";
import { defaultContent } from "@/lib/content/defaults";
import { contentSchemas, type ContentKey, type SiteContent } from "@/lib/content/schema";

function formatLockout(seconds: number) {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return `Too many failed attempts. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`;
}

export async function login(_prev: string | undefined, formData: FormData) {
  const locked = await getLoginLockoutSeconds();
  if (locked > 0) return formatLockout(locked);

  if (!(await checkPassword(String(formData.get("password") ?? "")))) {
    const newLock = await recordLoginFailure();
    return newLock > 0 ? formatLockout(newLock) : "Incorrect password";
  }

  await clearLoginFailures();
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export type SaveResult<T = unknown> = { ok: true; data: T } | { ok: false; errors: string[] };

export async function saveSection<K extends ContentKey>(key: K, value: unknown): Promise<SaveResult<SiteContent[K]>> {
  await requireAdmin();
  if (!Object.hasOwn(contentSchemas, key)) return { ok: false, errors: ["Unknown section"] };

  const parsed = contentSchemas[key].safeParse(value);
  if (!parsed.success) {
    return {
      ok: false,
      errors: parsed.error.issues.map((i) => (i.path.length ? `${i.path.map(humanize).join(" › ")}: ${i.message}` : i.message)),
    };
  }
  await writeSection(key, parsed.data as SiteContent[K]);
  await pruneOrphanedMedia();
  updateTag(CONTENT_TAG);
  return { ok: true, data: parsed.data as SiteContent[K] };
}

export async function restoreDefault<K extends ContentKey>(key: K) {
  await requireAdmin();
  if (!Object.hasOwn(contentSchemas, key)) throw new Error("Unknown section");
  await resetSection(key);
  await pruneOrphanedMedia();
  updateTag(CONTENT_TAG);
  return defaultContent[key];
}

const ALLOWED_MIMES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif", "image/gif"]);
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const ORPHAN_GRACE_MS = 24 * 60 * 60 * 1000;

function ascii(bytes: Uint8Array, start: number, end: number) {
  return String.fromCharCode(...bytes.subarray(start, end));
}

/** Verifies magic bytes rather than trusting client-supplied Content-Type headers. */
function detectImageType(bytes: Uint8Array): { mime: string; ext: string } | null {
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return { mime: "image/png", ext: "png" };
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { mime: "image/jpeg", ext: "jpg" };
  }
  if (bytes.length >= 6) {
    const header = ascii(bytes, 0, 6);
    if (header === "GIF87a" || header === "GIF89a") return { mime: "image/gif", ext: "gif" };
  }
  if (bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") {
    return { mime: "image/webp", ext: "webp" };
  }
  if (bytes.length >= 12 && ascii(bytes, 4, 8) === "ftyp") {
    const major = ascii(bytes, 8, 12);
    if (major === "avif" || major === "avis") return { mime: "image/avif", ext: "avif" };
    if (major === "mif1" || major === "msf1") {
      const boxSize = Math.min(
        bytes.length,
        64,
        ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0
      );
      for (let off = 16; off + 4 <= boxSize; off += 4) {
        const brand = ascii(bytes, off, off + 4);
        if (brand === "avif" || brand === "avis") return { mime: "image/avif", ext: "avif" };
      }
    }
  }
  return null;
}

export async function uploadImage(formData: FormData): Promise<{ url: string } | { error: string }> {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File)) return { error: "No file received" };
  // SVG is excluded on purpose: served from our own origin it could run scripts.
  if (file.type && !ALLOWED_MIMES.has(file.type)) {
    return { error: "Use a PNG, JPG, WebP, AVIF or GIF image" };
  }
  if (file.size === 0) return { error: "File is empty" };
  if (file.size > MAX_UPLOAD_BYTES) return { error: "Images must be 4 MB or smaller" };

  const bytes = await file.arrayBuffer();
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_UPLOAD_BYTES) {
    return { error: "Images must be 4 MB or smaller" };
  }
  const data = new Uint8Array(bytes);
  const detected = detectImageType(data);
  if (!detected) return { error: "File is not a valid PNG, JPG, WebP, AVIF or GIF image" };

  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const id = `${[...new Uint8Array(hash)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("")}.${detected.ext}`;

  await (await db()).execute({
    sql: "INSERT OR IGNORE INTO media (id, content_type, data, created_at) VALUES (?, ?, ?, ?)",
    args: [id, detected.mime, data, Date.now()],
  });
  return { url: `/media/${id}` };
}

/** Removes uploaded blobs older than 24 hours that are no longer referenced by any saved content section. */
async function pruneOrphanedMedia() {
  try {
    const client = await db();
    const cutoff = Date.now() - ORPHAN_GRACE_MS;
    const [contentRows, oldMediaRows] = await Promise.all([
      client.execute("SELECT value FROM content"),
      client.execute({ sql: "SELECT id FROM media WHERE created_at < ?", args: [cutoff] }),
    ]);
    if (!oldMediaRows.rows.length) return;

    const referenced = new Set<string>();
    const mediaPattern = /\/media\/([a-f0-9]+\.[a-z0-9]+)/gi;
    for (const row of contentRows.rows) {
      for (const match of String(row.value).matchAll(mediaPattern)) {
        referenced.add(match[1]);
      }
    }

    const orphans = oldMediaRows.rows.map((r) => String(r.id)).filter((id) => !referenced.has(id));
    if (!orphans.length) return;

    await client.batch(
      orphans.map((id) => ({ sql: "DELETE FROM media WHERE id = ?", args: [id] })),
      "write"
    );
  } catch (err) {
    console.error("[media] Failed to prune orphaned media:", err);
  }
}

function humanize(segment: PropertyKey) {
  return typeof segment === "number" ? `#${segment + 1}` : String(segment);
}
