import Link from "next/link";
import { ChevronDown, ChevronRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { ContentIcon } from "@/components/content-icons";
import { Button } from "@/components/ui/button";
import { telHref, whatsappHref } from "@/lib/content/format";
import type { Faq, Service } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; path: string };

/** Dark band at the top of inner pages: sits under the fixed, transparent navbar. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-navy-900 pt-32 pb-16 text-white sm:pt-36 sm:pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs crumbs={crumbs} />
        {eyebrow && (
          <p className="mt-8 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.25em] text-brand uppercase">
            <span className="h-px w-10 bg-current" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-4xl font-heading text-4xl leading-[0.95] font-bold tracking-tight uppercase sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {children && <div className="mt-6 max-w-3xl text-lg leading-relaxed text-white/70">{children}</div>}
      </div>
    </header>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-white/90">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="transition-colors hover:text-brand">
                    {c.name}
                  </Link>
                  <ChevronRight className="size-3.5" aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** WhatsApp quote + call buttons. `phone` is shown on the call button; `whatsapp` defaults to `phone` when omitted. */
export function EnquiryButtons({
  phone,
  whatsapp = phone,
  message,
  dark = false,
}: {
  phone: string;
  whatsapp?: string;
  message: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild size="lg" className="h-12 rounded-full px-6 font-semibold">
        <a href={whatsappHref(whatsapp, message)} target="_blank" rel="noopener">
          <WhatsAppIcon className="size-5" />
          Get a quote on WhatsApp
        </a>
      </Button>
      <Button
        asChild
        size="lg"
        variant="outline"
        className={cn(
          "h-12 rounded-full px-6 font-semibold",
          dark && "border-white/30 bg-white/5 text-white hover:bg-white hover:text-navy-900"
        )}
      >
        <a href={telHref(phone)}>
          <Phone className="size-4" />
          Call {phone}
        </a>
      </Button>
    </div>
  );
}

/** Multi-paragraph text from the dashboard (blank lines separate paragraphs; **bold** spans supported). */
export function RichParagraphs({ text, className }: { text: string; className?: string }) {
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className={cn("space-y-4 leading-relaxed text-muted-foreground", className)}>
      {paragraphs.map((p, i) => (
        <p key={i}>
          {p.split(/\*\*(.+?)\*\*/g).map((part, j) =>
            j % 2 ? (
              <strong key={j} className="font-semibold text-foreground">
                {part}
              </strong>
            ) : (
              part
            )
          )}
        </p>
      ))}
    </div>
  );
}

/** Optional Zambia-focused editorial section for category pages. */
export function OverviewSection({ heading, text }: { heading: string; text?: string }) {
  if (!text?.trim()) return null;
  return (
    <section className="border-t bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy uppercase sm:text-4xl">{heading}</h2>
          <RichParagraphs text={text} className="mt-5 text-base" />
        </div>
      </div>
    </section>
  );
}

/** Accessible accordion FAQ block paired with FAQPage JSON-LD. */
export function FaqSection({ heading, faqs }: { heading: string; faqs: Faq[] }) {
  if (!faqs.length) return null;
  return (
    <section className="border-t bg-secondary/40 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-navy uppercase sm:text-4xl">{heading}</h2>
        <div className="mt-8 grid max-w-4xl gap-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group rounded-2xl bg-white ring-1 ring-border transition-shadow open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
              </summary>
              <p className="border-t border-border/70 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Why buy from us" strip built from the dashboard's services. */
export function ServiceHighlights({ services }: { services: Service[] }) {
  if (!services.length) return null;
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy uppercase sm:text-4xl">
            Why buy from <span className="text-brand-deep">Mastone</span>
          </h2>
          <Link href="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-deep hover:text-navy">
            Spare parts &amp; servicing
            <ChevronRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s) => (
            <li key={s.title} className="flex gap-4 rounded-2xl bg-secondary/60 p-6 ring-1 ring-border">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-brand">
                <ContentIcon name={s.icon} className="size-5" />
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold tracking-wide text-navy uppercase">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Closing call to action. */
export function CtaBand({
  title,
  phone,
  whatsapp,
  message,
}: {
  title: string;
  phone: string;
  whatsapp?: string;
  message: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight uppercase sm:text-4xl">{title}</h2>
          <p className="mt-2 text-white/65">Prices, availability, delivery and financing: ask our team and we&apos;ll reply fast.</p>
        </div>
        <EnquiryButtons phone={phone} whatsapp={whatsapp} message={message} dark />
      </div>
    </section>
  );
}
