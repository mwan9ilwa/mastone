import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Footer } from "@/components/sections/footer";
import { buildCatalog } from "@/lib/catalog";
import { getContent } from "@/lib/content/store";

export default async function ProductsLayout({ children }: LayoutProps<"/products">) {
  const content = await getContent();
  const showShowcase = content.showcase.length > 0;
  const showTestimonials = content.testimonials.length > 0;

  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar
        phone={content.company.phone}
        home={false}
        showShowcase={showShowcase}
        showTestimonials={showTestimonials}
      />
      <main>{children}</main>
      <Footer
        company={content.company}
        brands={content.brands}
        catalog={buildCatalog(content.productCategories)}
        home={false}
        showShowcase={showShowcase}
        showTestimonials={showTestimonials}
      />
    </SmoothScroll>
  );
}
