import Link from "next/link";
import { notFound } from "next/navigation";
import { ictServices, getIctService, quotationUrl } from "@/data/ict-services";
import { pageMetadata } from "@/lib/seo/metadata";
import { serviceIcons } from "@/components/corporate/ServiceCards";
import { QuotationCTA } from "@/components/corporate/QuotationCTA";
export const dynamicParams = false;
export function generateStaticParams() {
  return ictServices.map((service) => ({ service: service.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const item = getIctService((await params).service);
  return item
    ? pageMetadata(`/services/${item.slug}`, {
        title: `${item.name} in Nigeria`,
        description: `${item.summary} Contact JKTL in Yenagoa or Port Harcourt.`,
      })
    : { robots: { index: false } };
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const item = getIctService((await params).service);
  if (!item) notFound();
  const Icon = serviceIcons[item.icon],
    url = `https://jktl.com.ng/services/${item.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": url + "#service",
        name: item.name,
        description: item.description,
        url,
        provider: {
          "@type": "Organization",
          name: "JK Technology Limited",
          url: "https://jktl.com.ng",
        },
        areaServed: [
          { "@type": "City", name: "Yenagoa" },
          { "@type": "City", name: "Port Harcourt" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://jktl.com.ng",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://jktl.com.ng/services",
          },
          { "@type": "ListItem", position: 3, name: item.name, item: url },
        ],
      },
    ],
  };
  return (
    <div className="bg-cream-50 text-navy-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <section className="mx-auto max-w-[1200px] px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        <nav
          aria-label="Breadcrumb"
          className="mb-9 flex flex-wrap gap-3 text-xs text-black/55"
        >
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services">Services</Link>
        </nav>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Icon size={34} className="text-[#80621c]" aria-hidden="true" />
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#80621c]">
              JKTL ICT Services
            </p>
            <h1 className="mt-4 text-4xl leading-tight tracking-tight sm:text-5xl">
              {item.name}
            </h1>
            <p className="mt-6 text-base leading-8 text-black/65">
              {item.description}
            </p>
            <Link
              className="btn-primary mt-8 rounded-full px-7 py-3.5 text-sm"
              href={quotationUrl(item.slug)}
            >
              Request a Quotation
            </Link>
          </div>
          <aside className="rounded-2xl border border-cream-300 bg-white p-7 sm:p-9">
            <h2 className="text-xl font-semibold">What we can help with</h2>
            <ul className="mt-6 grid gap-4 text-sm leading-7 text-black/65">
              {item.items.map((point) => (
                <li
                  className="border-b border-cream-200 pb-3 last:border-0"
                  key={point}
                >
                  {point}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <section className="border-y border-cream-300 bg-white px-5 py-14 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-9 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              A clear scope before work begins.
            </h2>
            <p className="mt-4 text-sm leading-8 text-black/65">
              {item.outcome}
            </p>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-sm leading-7 text-black/65">
              {item.steps.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl bg-cream-50 p-7">
            <h2 className="text-xl font-semibold">
              What to include in your enquiry
            </h2>
            <p className="mt-4 text-sm leading-8 text-black/65">
              {item.requirements}
            </p>
            <p className="mt-5 text-xs leading-6 text-black/55">
              Initial commercial focus: Yenagoa and Port Harcourt. Other
              locations, on-site visits and delivery arrangements are confirmed
              with your quotation.
            </p>
          </div>
        </div>
      </section>
      {item.slug === "websites-business-software" && (
        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
          <h2 className="text-2xl font-semibold">Keep using JKTL Business.</h2>
          <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold underline">
            <a href="https://business.jktl.com.ng">Open JKTL Business</a>
            <Link href="/templates">Browse free templates</Link>
            <Link href="/products/invoicing-payments">Free invoicing</Link>
            <Link href="/solutions/online-payments">Online payments</Link>
            <Link href="/products/custom-websites">Custom websites</Link>
            <Link href="/pricing">Current platform plans</Link>
          </div>
        </section>
      )}
      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <h2 className="text-2xl font-semibold">
          Questions about {item.name.toLowerCase()}
        </h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {item.faqs.map((faq) => (
            <article
              key={faq.question}
              className="rounded-xl border border-cream-300 bg-white p-6"
            >
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="mt-4 text-sm leading-7 text-black/65">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>
        <nav
          aria-label="Related ICT services"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#80621c]"
        >
          {ictServices
            .filter((service) => service.slug !== item.slug)
            .map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.name}
              </Link>
            ))}
        </nav>
      </section>
      <QuotationCTA />
    </div>
  );
}
