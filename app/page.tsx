import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Monitor, PanelsTopLeft, Wrench } from "lucide-react";
import { pageMetadata } from "@/lib/seo/metadata";
import { FeaturedCaseStudies } from "@/components/case-studies/FeaturedCaseStudies";
import { EntryProducts } from "@/components/home/EntryProducts";
import { ServiceCards } from "@/components/corporate/ServiceCards";
import { EngagementSteps } from "@/components/corporate/EngagementSteps";
import { QuotationCTA } from "@/components/corporate/QuotationCTA";
import { corporateIndustries, quotationUrl } from "@/data/ict-services";
import { appSignupUrl, appLoginUrl } from "@/data/index";

export const metadata = pageMetadata("/", {
  title: "ICT Equipment, Software Licensing & Technical Support",
  description:
    "JK Technology Limited supplies ICT equipment, software licensing and technical support, with a focus on Yenagoa and Port Harcourt. Request a quotation.",
});

export default function HomePage() {
  return (
    <div className="bg-cream-50 text-navy-900">
      <section className="border-b border-cream-300 bg-[#fdfcf8] px-5 pb-16 pt-32 sm:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#80621c]">
              JK Technology Limited
            </p>
            <h1 className="mt-6 text-[clamp(2.5rem,4.4vw,4.3rem)] font-medium leading-[1.08] tracking-[-.045em]">
              ICT Equipment, Software Licensing and{" "}
              <span className="text-[#80621c]">Technical Support.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#5b6472]">
              JKTL helps organisations source technology, equip their teams and
              keep their systems working. We supply equipment, deploy business
              software and provide ongoing technical support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={quotationUrl()}
                className="inline-flex items-center gap-3 rounded-full bg-[#C9A84C] px-6 py-4 text-sm font-semibold text-navy-900"
              >
                Request a Quotation{" "}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-navy-900/25 px-6 py-4 text-sm font-semibold"
              >
                Explore Our Services
              </Link>
            </div>
            <p className="mt-6 text-xs leading-6 text-[#62636a]">
              Focused on Yenagoa and Port Harcourt. Other locations served by
              arrangement.
            </p>
          </div>
          <div className="relative">
            <Image
              src="/brand/entrepreneur-studio.png"
              alt="An African entrepreneur working on a laptop in a bright shared workspace"
              width={1672}
              height={941}
              priority
              sizes="(max-width: 1023px) 100vw, 560px"
              className="aspect-[5/4] w-full rounded-[28px] object-cover object-[38%_center]"
            />
            <div className="relative mx-4 -mt-12 rounded-2xl border border-cream-300 bg-white p-5 shadow-sm sm:mx-6 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
                Technology for everyday work
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
                {[
                  { label: "Supply", Icon: Monitor },
                  { label: "Deploy", Icon: PanelsTopLeft },
                  { label: "Support", Icon: Wrench },
                ].map(({ label, Icon }) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    <Icon
                      size={18}
                      className="text-[#80621c]"
                      aria-hidden="true"
                    />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto grid max-w-[1200px] gap-7 md:grid-cols-[1fr_1.5fr]">
          <h2 className="text-3xl tracking-tight sm:text-4xl">
            The equipment behind your work.
            <br />
            <span className="text-[#80621c]">
              The support to keep it going.
            </span>
          </h2>
          <div>
            <p className="text-base leading-8 text-black/65">
              JK Technology Limited is a Nigerian technology company founded in
              2025. We bring together ICT equipment supply, software licensing,
              installation, maintenance and business software for organisations
              and individuals.
            </p>
            <p className="mt-4 text-sm leading-7 text-black/60">
              Work with our team on a specific technology requirement, or start
              with the JKTL Business platform for your website, invoices,
              appointments, customers and online payments.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#80621c]"
            >
              About JKTL <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section
        className="px-5 py-16 sm:px-8 sm:py-20"
        aria-labelledby="ict-services"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
            JKTL ICT Services
          </p>
          <h2
            id="ict-services"
            className="mt-4 text-3xl tracking-tight sm:text-5xl"
          >
            Practical technology. Clearly scoped.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-black/60">
            From a single device to a team-wide deployment, start with what you
            need. Equipment availability, licensing terms and the agreed work
            are confirmed in your quotation.
          </p>
          <ServiceCards />
        </div>
      </section>
      <section className="border-y border-cream-300 bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
            Who we serve
          </p>
          <h2 className="mt-4 text-3xl tracking-tight sm:text-4xl">
            Different workplaces. A clear starting point.
          </h2>
          <div className="mt-10 grid gap-x-9 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {corporateIndustries.map((industry) => (
              <div key={industry.id} className="border-t border-cream-300 pt-5">
                <h3 className="text-lg font-semibold">
                  <Link href={`/industries#${industry.id}`}>
                    {industry.name}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-black/60">
                  {industry.detail}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/industries"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#80621c]"
          >
            Explore industries <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section
        id="jktl-business"
        className="bg-[#060e2a] px-5 py-16 text-white sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#e2cf96]">
              Our business software platform
            </p>
            <h2 className="mt-4 text-4xl tracking-tight sm:text-5xl">
              JKTL Business
            </h2>
            <p className="mt-5 text-sm font-semibold text-[#e2cf96]">
              Free Websites · Free Invoicing · Online Payments
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
              Create a website, manage appointments and customer records, send
              professional invoices and collect online payments. Start with free
              tools and choose paid upgrades when your business needs them.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a
              href={appSignupUrl()}
              className="inline-flex items-center gap-3 rounded-full bg-[#C9A84C] px-7 py-4 text-sm font-semibold text-navy-900"
            >
              Start for free <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href={appLoginUrl()}
              className="inline-flex items-center rounded-full border border-white/40 px-7 py-4 text-sm font-semibold"
            >
              Business sign in
            </a>
            <div className="flex w-full flex-wrap gap-5 text-sm md:justify-end">
              <Link
                href="/how-it-works"
                className="underline underline-offset-4"
              >
                How it works
              </Link>
              <Link href="/pricing" className="underline underline-offset-4">
                Plans & pricing
              </Link>
              <a
                href="https://business.jktl.com.ng"
                className="underline underline-offset-4"
              >
                Open the platform
              </a>
            </div>
          </div>
        </div>
      </section>
      <EntryProducts />
      <FeaturedCaseStudies />
      <EngagementSteps />
      <QuotationCTA />
    </div>
  );
}
