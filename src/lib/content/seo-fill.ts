import { productFullName, slugify } from "@/lib/catalog";
import { defaultContent } from "@/lib/content/defaults";
import type { Product, ProductCategory } from "@/lib/content/schema";

const norm = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "");

/**
 * Non-destructively fills only blank SEO fields (`slug`, `seoTitle`, `seoDescription`, `overview`, `faqs`)
 * on existing categories and products using the curated copy in `defaultContent`.
 *
 * Safety guarantees:
 * - Never overwrites any field that already has content.
 * - Locks blank `slug` fields to each item's *current* derived URL slug so live URLs never change.
 * - Matches products across categories by brand + name so merged/reorganised categories still match.
 */
export function fillMissingProductSeo(categories: ProductCategory[]): {
  categories: ProductCategory[];
  filledFields: number;
  touchedItems: number;
} {
  const defaultCats = defaultContent.productCategories;
  const defaultCatBySlug = new Map<string, ProductCategory>();
  const defaultCatById = new Map<string, ProductCategory>();
  const defaultProductByKey = new Map<string, Product>();

  for (const dc of defaultCats) {
    defaultCatBySlug.set(slugify(dc.slug || dc.label), dc);
    defaultCatById.set(dc.id, dc);
    for (const dp of dc.products) {
      defaultProductByKey.set(norm(productFullName(dp)), dp);
      defaultProductByKey.set(norm(dp.name), dp);
    }
  }

  let filledFields = 0;
  let touchedItems = 0;

  const next = categories.map((cat) => {
    const currentSlug = slugify(cat.slug || cat.label);
    const defCat = defaultCatBySlug.get(currentSlug) ?? defaultCatById.get(cat.id);

    let catChanged = false;
    let nextCat: ProductCategory = cat;

    const patchCat = (changes: Partial<ProductCategory>) => {
      nextCat = { ...nextCat, ...changes };
      catChanged = true;
      filledFields++;
    };

    if (!nextCat.slug?.trim() && nextCat.label.trim()) {
      patchCat({ slug: slugify(nextCat.label) });
    }
    if (defCat) {
      if (!nextCat.seoTitle?.trim() && defCat.seoTitle) patchCat({ seoTitle: defCat.seoTitle });
      if (!nextCat.seoDescription?.trim() && defCat.seoDescription) patchCat({ seoDescription: defCat.seoDescription });
      if (!nextCat.overview?.trim() && defCat.overview) patchCat({ overview: defCat.overview });
      if ((!nextCat.faqs || nextCat.faqs.length === 0) && defCat.faqs.length > 0) {
        patchCat({ faqs: defCat.faqs.map((f) => ({ ...f })) });
      }
    }
    if (catChanged) touchedItems++;

    const nextProducts = nextCat.products.map((prod) => {
      const defProd =
        defaultProductByKey.get(norm(productFullName(prod))) ??
        defaultProductByKey.get(norm(prod.name));

      let prodChanged = false;
      let nextProd: Product = prod;

      const patchProd = (changes: Partial<Product>) => {
        nextProd = { ...nextProd, ...changes };
        prodChanged = true;
        filledFields++;
      };

      if (!nextProd.slug?.trim() && nextProd.name.trim()) {
        patchProd({ slug: slugify(productFullName(nextProd)) });
      }
      if (defProd) {
        if (!nextProd.seoTitle?.trim() && defProd.seoTitle) patchProd({ seoTitle: defProd.seoTitle });
        if (!nextProd.seoDescription?.trim() && defProd.seoDescription) patchProd({ seoDescription: defProd.seoDescription });
        if (!nextProd.overview?.trim() && defProd.overview) patchProd({ overview: defProd.overview });
        if ((!nextProd.faqs || nextProd.faqs.length === 0) && defProd.faqs.length > 0) {
          patchProd({ faqs: defProd.faqs.map((f) => ({ ...f })) });
        }
      }
      if (prodChanged) touchedItems++;
      return nextProd;
    });

    return { ...nextCat, products: nextProducts };
  });

  return { categories: next, filledFields, touchedItems };
}
