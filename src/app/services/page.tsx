import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Footer } from "@/components/sections/footer";
import { CtaBand, FaqSection, PageHeader } from "@/components/catalog/page-parts";
import { ContentIcon } from "@/components/content-icons";
import { buildCatalog } from "@/lib/catalog";
import type { Faq } from "@/lib/content/schema";
import { getContent } from "@/lib/content/store";
import { serializeJsonLd, servicesJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

const title = "Spare Parts & Equipment Servicing in Zambia";
const description =
  "Genuine SUNWARD, YTO and WEICHAI spare parts, premium engine oils, scheduled maintenance and technical support across Lusaka, Chibombo and Zambia.";

const serviceFaqs: Faq[] = [
  {
    question: "Which brands do you supply genuine spare parts for in Zambia?",
    answer:
      "Mastone Investments is an authorized supplier for SUNWARD machinery, YTO tractors and WEICHAI diesel generators and trucks, supplying genuine spare parts, filters and lubricants across Zambia, alongside support for other partner equipment we sell.",
  },
  {
    question: "What details should I send when ordering spare parts?",
    answer:
      "Share your machine brand, model (for example SUNWARD SWE210, YTO EX1304 or your WEICHAI generator kVA rating), serial number and part number or photo on WhatsApp so our technical team can verify the exact component.",
  },
  {
    question: "Do you provide on-site servicing outside Lusaka and Chibombo?",
    answer:
      "Yes. From our Chibombo base near Lusaka, our team supports commissioning, scheduled servicing and parts dispatch for farms, quarries, factories and mines in Central Province, Southern Province, the Copperbelt and across Zambia.",
  },
  {
    question: "Do you supply engine oils and service kits for heavy equipment and generators?",
    answer:
      "Yes. We supply premium engine oils and routine service filters suited to heavy-duty diesel engines working in dusty, high-load African operating conditions.",
  },
];

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/services",
});

export default async function ServicesPage() {
  const content = await getContent();
  const catalog = buildCatalog(content.productCategories);
  const showShowcase = content.showcase.length > 0;
  const showTestimonials = content.testimonials.length > 0;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services & Spare Parts", path: "/services" },
  ];

  return (
    <SmoothScroll>
      <ScrollProgress />
      <Navbar
        phone={content.company.phone}
        home={false}
        showShowcase={showShowcase}
        showTestimonials={showTestimonials}
      />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              servicesJsonLd({
                name: title,
                description,
                services: content.services,
                faqs: serviceFaqs,
              })
            ),
          }}
        />

        <PageHeader
          crumbs={crumbs}
          eyebrow="After-Sales & Parts"
          title={
            <>
              Spare parts, maintenance &amp; <span className="text-brand">technical support</span> in Zambia
            </>
          }
        >
          Every machine we supply is backed by genuine SUNWARD, YTO and WEICHAI spare parts, premium engine oils,
          commissioning guidance and responsive servicing from our Chibombo yard near Lusaka.
        </PageHeader>

        {content.services.length > 0 && (
          <section className="bg-secondary/60 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy uppercase sm:text-4xl">
                How we keep your fleet <span className="text-brand-deep">running</span>
              </h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {content.services.map((service, i) => (
                  <li key={`${service.title}-${i}`} className="flex gap-4 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-border">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-brand">
                      <ContentIcon name={service.icon} className="size-6" />
                    </span>
                    <div>
                      <h3 className="font-heading text-2xl font-bold tracking-wide text-navy uppercase">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="border-t bg-background py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy uppercase sm:text-4xl">
                Equipment ranges we <span className="text-brand-deep">support across Zambia</span>
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                From Lusaka construction sites and Copperbelt mines to commercial farms in Central and Southern Province,
                browse our equipment categories to view supported models or request parts for your fleet.
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {catalog.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={category.href}
                    className="group flex h-full flex-col rounded-2xl bg-secondary/60 p-6 ring-1 ring-border transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:ring-brand/50"
                  >
                    <h3 className="font-heading text-xl font-bold tracking-wide text-navy uppercase">{category.label}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{category.blurb}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep group-hover:text-navy">
                      View {category.products.length} {category.products.length === 1 ? "model" : "models"}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FaqSection heading="Spare parts & servicing FAQs" faqs={serviceFaqs} />

        <CtaBand
          title="Need spare parts or technical support?"
          phone={content.company.phone}
          whatsapp={content.company.whatsapp}
          message="Hello Mastone, I need assistance with spare parts or equipment servicing."
        />
      </main>
      <Footer
        company={content.company}
        brands={content.brands}
        catalog={catalog}
        home={false}
        showShowcase={showShowcase}
        showTestimonials={showTestimonials}
      />
    </SmoothScroll>
  );
}
