import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quotationUrl } from "@/data/ict-services";
export function QuotationCTA() {
  return (
    <section className="bg-[#060e2a] px-5 py-16 text-white sm:px-8 sm:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#e2cf96]">
            Let’s discuss your requirements
          </p>
          <h2 className="mt-4 text-3xl tracking-tight sm:text-4xl">
            The right technology starts with the right conversation.
          </h2>
          <p className="mt-5 text-sm leading-7 text-white/75">
            Share your equipment list, software needs or support challenge.
            We’ll confirm the scope and prepare a quotation.
          </p>
        </div>
        <Link
          href={quotationUrl()}
          className="inline-flex items-center justify-center gap-3 rounded-full bg-[#C9A84C] px-7 py-4 text-sm font-semibold text-[#060e2a]"
        >
          Request a Quotation <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
