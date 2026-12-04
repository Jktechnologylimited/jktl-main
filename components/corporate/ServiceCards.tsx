import Link from "next/link";
import {
  Monitor,
  Printer,
  PanelsTopLeft,
  Wrench,
  ShieldCheck,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { ictServices } from "@/data/ict-services";
export const serviceIcons = {
  Monitor,
  Printer,
  PanelsTopLeft,
  Wrench,
  ShieldCheck,
  Globe,
};
export function ServiceCards() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {ictServices.map((service) => {
        const Icon = serviceIcons[service.icon];
        return (
          <article
            key={service.slug}
            className="flex h-full flex-col rounded-2xl border border-cream-300 bg-white p-6 sm:p-8"
          >
            <Icon size={28} className="text-[#80621c]" aria-hidden="true" />
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-navy-900">
              <Link href={`/services/${service.slug}`}>{service.name}</Link>
            </h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-black/60">
              {service.summary}
            </p>
            <Link
              href={`/services/${service.slug}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#80621c]"
            >
              Explore service <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
