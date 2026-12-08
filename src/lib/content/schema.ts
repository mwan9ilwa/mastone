import { z } from "zod";
import { getVideoEmbedUrl } from "./video";

const text = z.string().trim().min(1, "Required");

/** Local image path accepted by next/image (uploaded `/media/…` or static `/images/…`). */
const isSafeLocalImage = (v: string) =>
  v.startsWith("/") && !v.startsWith("//") && !v.includes("\\") && !v.includes("..") && !/[\r\n]/.test(v);

const image = z
  .string()
  .trim()
  .min(1, "Image is required")
  .refine(isSafeLocalImage, "Upload an image or enter a site path starting with / (e.g. /images/products/excavator.png)");

const optionalImage = z
  .string()
  .trim()
  .transform((v) => v || undefined)
  .refine((v) => !v || isSafeLocalImage(v), "Upload an image or enter a site path starting with /")
  .optional();

/** Blank optional fields are stored as absent rather than "". */
const optionalText = z
  .string()
  .trim()
  .transform((v) => v || undefined)
  .optional();

const optionalPhone = z
  .string()
  .trim()
  .transform((v) => v || undefined)
  .refine((v) => {
    if (!v) return true;
    const digits = v.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }, "Enter a valid phone number with 8–15 digits (e.g. +260 972 249 991)")
  .optional();

/** Optional sticky URL slug; empty falls back to the item's name/label. */
const optionalSlug = z
  .string()
  .trim()
  .toLowerCase()
  .transform((v) => v || undefined)
  .refine((v) => !v || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v), "Use lowercase letters, numbers and hyphens (e.g. sunward-swe210)")
  .optional();

const httpUrl = z.url({ protocol: /^https?$/ });

export const iconNames = [
  "Truck",
  "Headset",
  "Wrench",
  "Package",
  "Droplet",
  "ShieldCheck",
  "Building2",
  "Pickaxe",
  "Sprout",
  "Zap",
  "Factory",
  "Tractor",
  "Fuel",
  "Cog",
  "HardHat",
  "Award",
] as const;

export const companySchema = z.object({
  name: text,
  tagline: text,
  phone: text,
  /** Optional second line, shown beside the main number. */
  secondaryPhone: optionalPhone,
  whatsapp: z.string().trim().regex(/^\d{8,15}$/, "Digits only, with country code (e.g. 260979106666)"),
  email: z.email(),
  facebook: text,
  facebookUrl: httpUrl,
  mapUrl: httpUrl,
  /** What the embedded map centres on: a place name, address or "lat, lng". Falls back to the address. */
  mapLocation: optionalText,
  /** Optional business hours (e.g. "Mo-Fr 08:00-17:00, Sa 08:00-13:00") for local search structured data. */
  openingHours: optionalText,
  address: z.array(text).min(1),
});

export const heroSlideSchema = z.object({
  eyebrow: text,
  title: z.tuple([text, text]),
  text: text,
  image,
  /** "photo" fills the slide; "product" floats a cut-out over a branded backdrop */
  kind: z.enum(["photo", "product"]),
  backdropWord: optionalText,
  secondaryImage: optionalImage,
});

export const specSchema = z.object({ label: text, value: text });
export const faqSchema = z.object({ question: text, answer: text });

export const productSchema = z.object({
  name: text,
  models: text,
  image,
  brand: text,
  /** Sticky URL segment (/products/<category>/<slug>); leave blank to derive from brand + name. */
  slug: optionalSlug,
  /** WhatsApp/phone number for enquiries about this product; overrides the category's. */
  enquiryPhone: optionalPhone,
  /** Multi-paragraph description shown on the product page (blank lines separate paragraphs; **bold** supported). */
  overview: optionalText,
  /** Optional custom search title (without the site name suffix). */
  seoTitle: optionalText,
  /** Optional custom meta description (~155 characters). */
  seoDescription: optionalText,
  /** Technical specifications, shown in order on the product card. */
  specs: z.array(specSchema).default([]),
  /** Optional buyer Q&As shown on the product page and in FAQPage structured data. */
  faqs: z.array(faqSchema).default([]),
});

export const productCategorySchema = z.object({
  id: text,
  label: text,
  blurb: text,
  /** Sticky URL segment (/products/<slug>); leave blank to derive from the category name. */
  slug: optionalSlug,
  /** WhatsApp/phone number for enquiries about this category. Falls back to the company WhatsApp number. */
  enquiryPhone: optionalPhone,
  /** Optional Zambia-focused buying guide shown on the category page. */
  overview: optionalText,
  /** Optional custom search title (without the site name suffix). */
  seoTitle: optionalText,
  /** Optional custom meta description (~155 characters). */
  seoDescription: optionalText,
  /** Optional category-level FAQs shown on the category page and in FAQPage structured data. */
  faqs: z.array(faqSchema).default([]),
  products: z.array(productSchema),
});

export const brandSchema = z.object({ name: text, logo: image });

export const aboutSchema = z.object({
  /** Wrap words in **double asterisks** to bold them. */
  paragraphs: z.array(text).min(1),
  points: z.array(text),
  stats: z.array(
    z.object({
      value: z.coerce.number(),
      suffix: optionalText,
      label: text,
      /** Show thousands separators (turn off for years). */
      format: z.boolean().default(true),
    })
  ),
});

export const serviceSchema = z.object({ icon: z.enum(iconNames), title: text, text: text });

export const industrySchema = serviceSchema.extend({ image });

export const testimonialSchema = z.object({
  quote: text,
  name: text,
  position: optionalText,
  company: optionalText,
  image: optionalImage,
});

export const showcaseItemSchema = z
  .object({
    kind: z.enum(["photo", "video"]),
    title: text,
    description: optionalText,
    image: optionalImage,
    videoUrl: optionalText,
    poster: optionalImage,
  })
  .superRefine((item, ctx) => {
    if (item.kind === "photo" && !item.image) {
      ctx.addIssue({ code: "custom", path: ["image"], message: "Image is required" });
    }
    if (item.kind === "video") {
      if (!item.videoUrl) {
        ctx.addIssue({ code: "custom", path: ["videoUrl"], message: "Video URL is required" });
      } else if (!getVideoEmbedUrl(item.videoUrl)) {
        ctx.addIssue({
          code: "custom",
          path: ["videoUrl"],
          message:
            "Use a supported video link (YouTube, Vimeo, Dailymotion, Facebook, TikTok, Instagram, Rumble, Loom, Wistia or Streamable) or an MP4/WebM URL",
        });
      }
    }
  });

export const contentSchemas = {
  company: companySchema,
  heroSlides: z.array(heroSlideSchema).min(1, "Add at least one slide"),
  productCategories: z.array(productCategorySchema).min(1, "Add at least one category"),
  brands: z.array(brandSchema),
  about: aboutSchema,
  services: z.array(serviceSchema),
  industries: z.array(industrySchema),
  testimonials: z.array(testimonialSchema),
  showcase: z.array(showcaseItemSchema),
};

export type ContentKey = keyof typeof contentSchemas;
export type SiteContent = { [K in ContentKey]: z.output<(typeof contentSchemas)[K]> };

export type IconName = (typeof iconNames)[number];
export type Company = SiteContent["company"];
export type HeroSlide = z.output<typeof heroSlideSchema>;
export type Product = z.output<typeof productSchema>;
export type ProductCategory = z.output<typeof productCategorySchema>;
export type Faq = z.output<typeof faqSchema>;
export type Brand = z.output<typeof brandSchema>;
export type About = SiteContent["about"];
export type Service = z.output<typeof serviceSchema>;
export type Industry = z.output<typeof industrySchema>;
export type Testimonial = z.output<typeof testimonialSchema>;
export type ShowcaseItem = z.output<typeof showcaseItemSchema>;
