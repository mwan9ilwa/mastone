import type { MetadataRoute } from "next";
import { buildCatalog } from "@/lib/catalog";
import { getContent, getContentTimestamps } from "@/lib/content/store";
import { absoluteUrl } from "@/lib/site";

function safeImageUrl(path: string) {
  try {
    return absoluteUrl(path);
  } catch {
    return null;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, timestamps] = await Promise.all([getContent(), getContentTimestamps()]);
  const catalog = buildCatalog(content.productCategories);

  const allUpdated = Object.values(timestamps).filter((t): t is number => typeof t === "number");
  const homeLastMod = allUpdated.length ? new Date(Math.max(...allUpdated)) : undefined;
  const catalogLastMod = timestamps.productCategories ? new Date(timestamps.productCategories) : homeLastMod;
  const servicesLastMod = timestamps.services ? new Date(timestamps.services) : homeLastMod;

  // Image entries help product photos show up in Google Images.
  const images = (list: string[]) =>
    [...new Set(list)].map(safeImageUrl).filter((url): url is string => Boolean(url));

  return [
    {
      url: absoluteUrl("/"),
      ...(homeLastMod && { lastModified: homeLastMod }),
      changeFrequency: "weekly",
      priority: 1,
      images: images([
        ...content.heroSlides.map((s) => s.image),
        ...content.industries.map((i) => i.image),
      ]),
    },
    {
      url: absoluteUrl("/products"),
      ...(catalogLastMod && { lastModified: catalogLastMod }),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/services"),
      ...(servicesLastMod && { lastModified: servicesLastMod }),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...catalog.flatMap((category) => [
      {
        url: absoluteUrl(category.href),
        ...(catalogLastMod && { lastModified: catalogLastMod }),
        changeFrequency: "weekly" as const,
        priority: 0.8,
        images: images(category.products.map((p) => p.image)),
      },
      ...category.products.map((product) => ({
        url: absoluteUrl(product.href),
        ...(catalogLastMod && { lastModified: catalogLastMod }),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        images: images([product.image]),
      })),
    ]),
  ];
}
