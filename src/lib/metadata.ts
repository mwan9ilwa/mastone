import type { Metadata } from "next";
import { absoluteUrl, siteName } from "@/lib/site";

/**
 * Metadata for an inner page. Child `openGraph`/`twitter` objects replace the root layout's rather than merging,
 * so the shared fields are repeated here. When no `image` is passed, Next.js falls back to app/opengraph-image.tsx.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt?: string };
}): Metadata {
  let resolvedImage: string | undefined;
  if (image?.url) {
    try {
      resolvedImage = absoluteUrl(image.url);
    } catch {
      resolvedImage = undefined;
    }
  }
  const images = resolvedImage ? [{ url: resolvedImage, alt: image?.alt ?? title }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_ZM", siteName, url: path, title, description, ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}
