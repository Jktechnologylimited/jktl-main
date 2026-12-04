import Link from "next/link";
import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceCards } from "@/components/corporate/ServiceCards";
import { EngagementSteps } from "@/components/corporate/EngagementSteps";
import { QuotationCTA } from "@/components/corporate/QuotationCTA";
import { quotationUrl } from "@/data/ict-services";
export const metadata = pageMetadata("/services", {
  title: "ICT Services in Yenagoa & Port Harcourt",
  description:
    "Explore JKTL ICT equipment supply, printer maintenance, software licensing, IT support, practical data protection, websites and business software in Nigeria.",
});
export default function ServicesPage() {
  return (
    <div className="bg-cream-50 text-navy-900">
      <section className="px-5 pb-16 pt-32 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
            JKTL ICT Services
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl leading-tight tracking-tight sm:text-6xl">
            Technology for the work you need to do.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-black/60">
            Equipment, software and technical support for organisations and
            individuals. Our initial commercial focus is Yenagoa and Port
            Harcourt, with other locations served by arrangement.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              className="btn-primary rounded-full px-7 py-3.5 text-sm"
              href={quotationUrl()}
            >
              Request a Quotation
            </Link>
            <a
              className="btn-outline-navy rounded-full px-7 py-3.5 text-sm"
              href="https://business.jktl.com.ng"
            >
              Explore JKTL Business
            </a>
          </div>
          <ServiceCards />
          <p className="mt-8 text-sm leading-7 text-black/55">
            Equipment, licensing and service engagements are quotation-based.
            Specifications, availability, installation, warranty terms and
            recurring costs are confirmed for the work you agree to.
          </p>
        </div>
      </section>
      <EngagementSteps />
      <QuotationCTA />
    </div>
  );
}
