import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo/metadata";
import { QuotationCTA } from "@/components/corporate/QuotationCTA";
import { corporateIndustries } from "@/data/ict-services";

export const metadata = pageMetadata("/about", {
  title: "About JK Technology Limited",
  description:
    "Founded in 2025, JK Technology Limited is a Nigerian technology company providing ICT equipment, software licensing, technical support and JKTL Business.",
});
export default function AboutPage() {
  return (
    <div className="bg-cream-50 text-navy-900">
      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
            About JK Technology Limited
          </p>
          <h1 className="mt-5 text-4xl leading-tight tracking-tight sm:text-5xl">
            Technology that supports the work you do.
          </h1>
          <p className="mt-6 text-base leading-8 text-black/65">
            JK Technology Limited is a Nigerian technology company founded in
            2025. We help organisations and individuals source ICT equipment,
            deploy software and keep their systems working.
          </p>
          <p className="mt-4 text-sm leading-7 text-black/60">
            Our initial commercial focus is Yenagoa and Port Harcourt. Equipment
            supply, delivery, on-site work and support for other locations are
            agreed around the requirements of each engagement.
          </p>
        </div>
        <Image
          src="/brand/entrepreneur-studio.png"
          alt="An African entrepreneur using a laptop in a shared workspace"
          width={1672}
          height={941}
          sizes="(max-width: 1023px) 100vw, 560px"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
      </section>
      <section className="border-y border-cream-300 bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-3xl tracking-tight sm:text-4xl">
            Two ways to work with JKTL.
          </h2>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-cream-300 bg-cream-50 p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
                Equipment & technical services
              </p>
              <h3 className="mt-4 text-2xl font-semibold">JKTL ICT Services</h3>
              <p className="mt-5 text-sm leading-8 text-black/65">
                Equipment supply, printer consumables and maintenance, software
                licensing, installation, IT support and practical data
                protection. We discuss the need, confirm the scope and prepare a
                quotation before work begins.
              </p>
              <Link
                href="/services"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#80621c]"
              >
                Explore ICT Services{" "}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </article>
            <article className="rounded-2xl bg-[#060e2a] p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#e2cf96]">
                Our business software platform
              </p>
              <h3 className="mt-4 text-2xl font-semibold">JKTL Business</h3>
              <p className="mt-5 text-sm leading-8 text-white/80">
                Websites, professional invoicing, appointments, customer
                management and online payment collection. Start with the free
                tools you need, explore published plans or discuss a custom
                website or software project.
              </p>
              <a
                href="https://business.jktl.com.ng"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2cf96]"
              >
                Open JKTL Business <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl tracking-tight">
            Built around real requirements.
          </h2>
          <p className="mt-5 text-sm leading-8 text-black/65">
            We work from the equipment, users and outcomes you describe.
            Specifications, availability, licence terms, delivery, installation
            and ongoing responsibilities are confirmed in the agreed scope.
          </p>
          <p className="mt-4 text-sm leading-8 text-black/65">
            For advanced security or specialist engagements, we first assess the
            requirements and appropriate delivery support. We agree the work,
            responsibilities and handover with you before proceeding.
          </p>
        </div>
        <div>
          <h2 className="text-3xl tracking-tight">Who we serve</h2>
          <ul className="mt-5 grid gap-3 text-sm leading-7">
            {corporateIndustries.map((industry) => (
              <li key={industry.id}>
                <Link
                  href={`/industries#${industry.id}`}
                  className="underline underline-offset-4"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/case-studies"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#80621c]"
          >
            Explore our published customer work{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <QuotationCTA />
    </div>
  );
}
