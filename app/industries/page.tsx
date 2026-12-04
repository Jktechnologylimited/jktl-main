import { pageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import CTABanner from "@/components/shared/CTABanner";
import Icon from "@/components/shared/Icon";
import { Reveal } from "@/components/shared/Reveal";
import { industries, appSignupUrl } from "@/data/index";
import { corporateIndustries, quotationUrl } from "@/data/ict-services";
import { getWebsiteTemplate } from "@/lib/website-templates";

const industryTemplates: Record<string, string[]> = {
  "beauty-personal-care": ["hair-salon", "beauty-atelier"],
  "fitness-wellness": ["fitness", "spa-solace"],
  "med-spas-aesthetics": ["nacre-aesthetics", "lumivie-skin"],
  "food-hospitality": ["restaurant", "kora-coffee"],
  "retail-trade": ["retail"],
  events: ["events"],
  "content-media": ["photography"],
  nightlife: ["music-label"],
  travel: ["travel", "hotel"],
  fashion: ["fashion", "dressmaker-atelier"],
};

export const metadata: Metadata = pageMetadata("/industries", {
  title: "Industries We Serve",
  description:
    "ICT equipment, software licensing and support for companies, government, schools, healthcare, SMEs and individuals, alongside JKTL Business industry tools.",
  alternates: { canonical: "https://jktl.com.ng/industries" },
});

export default function IndustriesPage() {
  return (
    <div className="bg-cream-50">
      <PageHero
        eyebrow="Industries We Serve"
        heading="Technology for your workplace. Tools for your business."
        subhead="Equipment, software and technical support around your requirements, with an initial focus on Yenagoa and Port Harcourt. Other locations by arrangement."
        primaryLabel="Request a Quotation"
        primaryHref={quotationUrl()}
        secondaryLabel="Explore ICT Services"
        secondaryHref="/services"
        imageNode={
          <Image
            src="/brand/entrepreneur-studio.png"
            alt="An African entrepreneur working with a laptop"
            width={1672}
            height={941}
            className="w-full h-full object-cover"
          />
        }
      />

      <section className="px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-3xl tracking-tight text-navy-900">
            Who we serve
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {corporateIndustries.map((industry) => (
              <article
                key={industry.id}
                id={industry.id}
                className="scroll-mt-24 rounded-2xl border border-cream-300 bg-white p-7"
              >
                <h3 className="text-lg font-semibold text-navy-900">
                  {industry.name}
                </h3>
                <p className="mt-4 text-sm leading-7 text-black/65">
                  {industry.detail}
                </p>
                <Link
                  href={quotationUrl()}
                  className="mt-5 inline-block text-sm font-semibold text-[#80621c] underline underline-offset-4"
                >
                  Discuss your requirements
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
          JKTL Business
        </p>
        <h2 className="mt-4 text-3xl tracking-tight text-navy-900">
          Find tools and templates for your industry.
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-8 text-black/65">
          The JKTL Business platform supports service and product businesses
          with websites, invoices, appointments and customer management. Explore
          the existing industry tools and designs below.
        </p>
      </section>

      <section className="bg-white px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-y border-cream-300">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-16">
          {industries.map((ind, i) => (
            <div
              key={ind.slug}
              id={ind.slug}
              className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center scroll-mt-24"
            >
              <Reveal y={0} className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div
                  className="rounded overflow-hidden border border-cream-300"
                  style={{ aspectRatio: "4/3" }}
                >
                  <Image
                    src={ind.image}
                    alt={ind.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1} className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "rgba(6,14,42,0.05)" }}
                >
                  <Icon name={ind.icon} size={22} className="text-navy-900" />
                </div>
                <h2 className="display-lg text-navy-900 mb-3">{ind.title}</h2>
                <p className="body-md text-black/60 mb-5">{ind.blurb}</p>
                <div className="flex flex-wrap gap-2">
                  {ind.examples.map((ex) => (
                    <span
                      key={ex}
                      className="text-[0.75rem] px-3 py-1.5 rounded-full"
                      style={{
                        background: "var(--site-tint)",
                        border: "1px solid var(--cream-300)",
                        color: "var(--site-muted)",
                      }}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
                <nav
                  aria-label={`${ind.title} templates`}
                  className="mt-5 flex flex-wrap gap-5 text-sm underline"
                >
                  {(industryTemplates[ind.slug] || []).map((id) => {
                    const template = getWebsiteTemplate(id);
                    return template ? (
                      <Link
                        prefetch={false}
                        key={id}
                        href={`/templates/${id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {template.name} template
                      </Link>
                    ) : null;
                  })}
                </nav>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section
        className="px-4 sm:px-6 lg:px-8 py-6"
        style={{ background: "var(--site-tint)" }}
      >
        <p className="text-center body-sm text-black/45 max-w-[640px] mx-auto py-8">
          Don&apos;t see your exact type of business? JKTL Business is flexible
          enough for most service and product businesses --{" "}
          <Link href="/contact" style={{ color: "var(--site-text)" }}>
            talk to us
          </Link>{" "}
          and we&apos;ll tell you honestly if it&apos;s a fit.
        </p>
      </section>

      <CTABanner
        heading="Find Your Industry Above?"
        subhead="No card required. Set up your business and go live today."
        primaryLabel="Get started free"
        primaryHref={appSignupUrl()}
        secondaryLabel="See How It Works"
        secondaryHref="/how-it-works"
      />
    </div>
  );
}
