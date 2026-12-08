import type { Product, ProductCategory } from "@/lib/content/schema";

/**
 * URLs for the product catalogue, derived from dashboard content:
 *   /products/<category label>/<brand + product name>, e.g. /products/excavators/sunward-swe210
 * Renaming a category or product in the dashboard changes its URL.
 */

export const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "item";

export type CatalogProduct = Product & {
  slug: string;
  href: string;
  /** "SUNWARD SWE210"; skips the brand when the product name already starts with it. */
  fullName: string;
};
export type CatalogCategory = Omit<ProductCategory, "products"> & {
  slug: string;
  href: string;
  products: CatalogProduct[];
};

/** Gives a list of base slugs globally unique values by appending -2, -3… whenever a slug is already taken. */
function uniqueSlugs(bases: string[]) {
  const used = new Set<string>();
  return bases.map((base) => {
    let candidate = base;
    let n = 2;
    while (used.has(candidate)) {
      candidate = `${base}-${n++}`;
    }
    used.add(candidate);
    return candidate;
  });
}

export const productFullName = (p: Pick<Product, "brand" | "name">) =>
  p.name.toLowerCase().startsWith(p.brand.toLowerCase()) ? p.name : `${p.brand} ${p.name}`;

export function buildCatalog(categories: ProductCategory[]): CatalogCategory[] {
  const categorySlugs = uniqueSlugs(categories.map((c) => slugify(c.slug || c.label)));
  return categories.map((category, i) => {
    const href = `/products/${categorySlugs[i]}`;
    const productSlugs = uniqueSlugs(category.products.map((p) => slugify(p.slug || productFullName(p))));
    return {
      ...category,
      slug: categorySlugs[i],
      href,
      products: category.products.map((p, j) => ({
        ...p,
        slug: productSlugs[j],
        href: `${href}/${productSlugs[j]}`,
        fullName: productFullName(p),
      })),
    };
  });
}

export function findCategory(catalog: CatalogCategory[], slug: string) {
  return catalog.find((c) => c.slug === slug);
}

/** Brands carried in a category, in order of first appearance. */
export const categoryBrands = (category: CatalogCategory) => [...new Set(category.products.map((p) => p.brand))];

/* ---------- Page copy: titles and descriptions built from product data ---------- */

const listJoin = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const titleCase = (text: string) => text.replace(/\b[a-z]/g, (c) => c.toUpperCase());

const plainText = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\s+/g, " ").trim();

/** Trims to ~155 characters at a word boundary, for meta descriptions. */
export const clip = (text: string, max = 155) => {
  if (text.length <= max) return text;
  const cut = text.lastIndexOf(" ", max - 1);
  const end = cut > 0 ? cut : max - 1;
  return `${text.slice(0, end).replace(/[,.;:\s]+$/, "")}…`;
};

/** Keeps auto-generated titles compact so the ` | Mastone` suffix fits cleanly in Google SERPs. */
function conciseTitle(subject: string) {
  const long = `${subject} for Sale in Zambia`;
  return long.length <= 52 ? long : `${subject} in Zambia`;
}

/** Drops leading words from `type` that duplicate trailing words of `name` (e.g. "Africa Mining" + "Mining excavator"). */
function appendNonOverlappingType(fullName: string, type: string) {
  const nameWords = fullName.toLowerCase().split(/\s+/);
  const typeWords = type.trim().split(/\s+/);
  let overlap = 0;
  for (let k = Math.min(nameWords.length, typeWords.length); k > 0; k--) {
    const suffix = nameWords.slice(-k).join(" ");
    const prefix = typeWords.slice(0, k).join(" ").toLowerCase();
    if (suffix === prefix) {
      overlap = k;
      break;
    }
  }
  const rest = typeWords.slice(overlap).join(" ");
  return rest ? `${fullName} ${titleCase(rest)}` : fullName;
}

export function categoryCopy(category: CatalogCategory) {
  const brands = categoryBrands(category);
  const brandPrefix = brands.length && brands.length <= 2 ? `${brands.join(" & ")} ` : "";
  const isAgriculture = category.id === "agriculture" && !category.seoTitle;
  const categoryName = isAgriculture ? "YTO Tractors" : category.label;
  const brandPhrase = brands.length ? `${listJoin(brands)} ` : "";
  const intro = isAgriculture
    ? `${category.blurb} Mastone Investments supplies YTO tractors for farms across Zambia, with delivery, genuine spare parts, maintenance and after-sales support.`
    : `${category.blurb} Mastone Investments supplies ${brandPhrase}${category.label.toLowerCase()} across Zambia, with delivery, genuine spare parts, maintenance and after-sales support.`;

  const defaultTitle = isAgriculture
    ? conciseTitle(categoryName)
    : conciseTitle(`${brandPrefix}${categoryName}`.length <= 42 ? `${brandPrefix}${categoryName}` : categoryName);

  const defaultDescription = clip(
    category.overview
      ? plainText(category.overview)
      : `${categoryName} for sale in Zambia${
          category.products.length
            ? `: ${listJoin(category.products.slice(0, 4).map((p) => p.fullName))}${category.products.length > 4 ? " and more" : ""}`
            : ""
        }. ${category.blurb}`
  );

  return {
    title: category.seoTitle ?? defaultTitle,
    heading: `${categoryName} in Zambia`,
    intro,
    description: category.seoDescription ? clip(category.seoDescription) : defaultDescription,
  };
}

export function productCopy(product: CatalogProduct, category: CatalogCategory) {
  // Product "models" doubles as a type, e.g. "Hydraulic excavator"; skip it in titles when it's a long phrase.
  // It can also be a model line such as "WEICHAI Landking"; that goes in brackets instead.
  const models = product.models.toLowerCase();
  const name = product.fullName.toLowerCase();
  const isType = product.models.length <= 32 && !/[·|]/.test(models) && !models.includes(product.brand.toLowerCase());
  const named = isType && !name.includes(models) ? appendNonOverlappingType(product.fullName, product.models) : product.fullName;
  // Skip the bracketed note when every word of it is already in the name ("SINOTRUK HOWO Tipper Truck").
  const note = !isType && !models.split(/\s+/).every((w) => name.includes(w)) ? ` (${product.models})` : "";
  const keySpecs = product.specs
    .slice(0, 3)
    .map((s) => `${s.label.toLowerCase()} ${s.value}`)
    .join(", ");
  const summary = `${named}${note} for sale in Zambia${keySpecs ? `: ${keySpecs}` : ""}.`;
  const defaultDescription = clip(
    product.overview
      ? `${named} in Zambia. ${plainText(product.overview)}`
      : `${summary} Genuine parts, delivery and after-sales support from Mastone Investments.`
  );
  return {
    title: product.seoTitle ?? conciseTitle(named),
    heading: product.fullName,
    summary: `${summary} Supplied by Mastone Investments with delivery, genuine spare parts and after-sales support. ${category.blurb}`,
    description: product.seoDescription ? clip(product.seoDescription) : defaultDescription,
  };
}
