import { db } from "@/lib/db";

const MEDIA_ID = /^[a-f0-9]{24}\.(?:png|jpg|webp|avif|gif)$/;
const ALLOWED_MIMES = new Set(["image/png", "image/jpeg", "image/webp", "image/avif", "image/gif"]);

/** Serves images uploaded from the dashboard. Names are content hashes, so responses never change and cache forever. */
export async function GET(_req: Request, ctx: RouteContext<"/media/[file]">) {
  const { file } = await ctx.params;
  if (!MEDIA_ID.test(file)) return new Response("Not found", { status: 404 });

  const { rows } = await (await db()).execute({
    sql: "SELECT content_type, data FROM media WHERE id = ?",
    args: [file],
  });
  const row = rows[0];
  const contentType = typeof row?.content_type === "string" ? row.content_type : "";
  if (!row || !ALLOWED_MIMES.has(contentType)) return new Response("Not found", { status: 404 });

  return new Response(row.data as ArrayBuffer, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
