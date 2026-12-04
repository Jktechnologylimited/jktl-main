"use client";
import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/data/index";
import { ictServices, getIctService } from "@/data/ict-services";

const inputCls =
  "mt-2 w-full rounded-lg border border-cream-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-[var(--site-muted)] focus:border-[#80621c] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#80621c]";
export default function ContactContent({
  context,
}: {
  context: { product: string; plan: string; billing: string; service: string };
}) {
  const [sent, setSent] = useState(false),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...context, ...data, type: "ict-quotation" }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true)
        throw new Error(
          result?.error ||
            "We could not deliver your enquiry. Please try again or contact us directly.",
        );
      setSent(true);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Please try again or contact us directly.",
      );
    } finally {
      setBusy(false);
    }
  }
  const initialService =
    getIctService(context.service)?.slug ||
    (context.product ? "websites-business-software" : "");
  return (
    <div className="bg-cream-50 text-navy-900">
      <section className="mx-auto max-w-[1200px] px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#80621c]">
          Contact JK Technology Limited
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-tight tracking-tight sm:text-5xl">
          Let’s discuss your technology requirements.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-black/65">
          Share what you need to source, install or maintain. We’ll review your
          requirements and confirm the scope, availability and quotation with
          you.
        </p>
      </section>
      <section
        id="form"
        className="scroll-mt-24 border-y border-cream-300 bg-white px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div id="quotation" className="scroll-mt-28">
            <h2 className="text-2xl font-semibold tracking-tight">
              Request a Quotation
            </h2>
            <p className="mt-3 text-sm leading-7 text-black/60">
              Fields marked * are required. Include quantities and equipment
              models where relevant.
            </p>
            {sent ? (
              <div
                role="status"
                className="mt-7 rounded-2xl border border-green-200 bg-green-50 p-7 text-green-950"
              >
                <CheckCircle2
                  size={28}
                  className="text-green-700"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-xl font-semibold">
                  Enquiry sent to JKTL
                </h3>
                <p className="mt-3 text-sm leading-7">
                  Your enquiry has been accepted for delivery to our team. We’ll
                  follow up using the contact details you provided.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="mt-7 grid gap-5 sm:grid-cols-2"
              >
                {context.product && (
                  <p className="rounded-lg bg-cream-50 p-4 text-sm sm:col-span-2">
                    Enquiry: {context.product}
                    {context.plan
                      ? ` · ${context.plan} · ${context.billing} billing`
                      : ""}
                  </p>
                )}
                <label className="text-sm font-medium">
                  Name *
                  <input
                    className={inputCls}
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={120}
                    placeholder="Your full name"
                  />
                </label>
                <label className="text-sm font-medium">
                  Organisation{" "}
                  <span className="font-normal text-black/55">(optional)</span>
                  <input
                    className={inputCls}
                    name="businessName"
                    autoComplete="organization"
                    maxLength={200}
                    placeholder="Company, school or organisation"
                  />
                </label>
                <label className="text-sm font-medium">
                  Email *
                  <input
                    className={inputCls}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>
                <label className="text-sm font-medium">
                  Phone number *
                  <input
                    className={inputCls}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    maxLength={40}
                    placeholder="e.g. +234 800 000 0000"
                  />
                </label>
                <label className="text-sm font-medium">
                  Location *
                  <input
                    className={inputCls}
                    name="location"
                    autoComplete="address-level2"
                    required
                    maxLength={160}
                    placeholder="City and state"
                  />
                </label>
                <label className="text-sm font-medium">
                  Required service *
                  <select
                    className={inputCls}
                    name="service"
                    required
                    defaultValue={initialService}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {ictServices.map((service) => (
                      <option key={service.slug} value={service.slug}>
                        {service.name}
                      </option>
                    ))}
                    <option value="general-enquiry">
                      General enquiry / help choosing
                    </option>
                  </select>
                </label>
                <label className="text-sm font-medium sm:col-span-2">
                  Requirements *
                  <textarea
                    className={inputCls}
                    name="message"
                    rows={5}
                    required
                    maxLength={5000}
                    placeholder="What do you need? Include quantities, preferred models, the issue to resolve and your required timeframe."
                  />
                </label>
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <p className="text-xs leading-6 text-black/60 sm:col-span-2">
                  We use these details to respond to your enquiry. Please do not
                  include passwords, licence keys or confidential documents.
                  Read our{" "}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-4"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-800 sm:col-span-2"
                  >
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-7 py-4 text-sm font-semibold text-navy-900 disabled:opacity-60 sm:justify-self-start"
                >
                  {busy && (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  {busy ? "Sending enquiry…" : "Send quotation request"}
                </button>
              </form>
            )}
          </div>
          <aside className="h-fit rounded-2xl border border-cream-300 bg-cream-50 p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Speak with our team</h2>
            <p className="mt-3 text-sm leading-7 text-black/60">
              Prefer to discuss it directly? Use any of these contact options.
            </p>
            <div className="mt-6 grid gap-5 text-sm">
              <a
                className="flex items-start gap-3 break-all underline underline-offset-4"
                href={`mailto:${siteConfig.email}`}
              >
                <Mail size={19} className="shrink-0" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <a
                className="flex items-center gap-3 underline underline-offset-4"
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              >
                <Phone size={19} aria-hidden="true" />
                {siteConfig.phone}
              </a>
              <a
                className="flex items-center gap-3 underline underline-offset-4"
                href={`https://wa.me/${siteConfig.whatsapp}`}
              >
                <MessageCircle size={19} aria-hidden="true" />
                Message on WhatsApp
              </a>
            </div>
            <div className="mt-8 border-t border-cream-300 pt-6">
              <MapPin size={22} className="text-[#80621c]" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">Service focus</h3>
              <p className="mt-3 text-sm leading-7 text-black/65">
                Yenagoa and Port Harcourt. Other locations, visits and delivery
                are served by arrangement.
              </p>
            </div>
            <div className="mt-8 border-t border-cream-300 pt-6">
              <h3 className="font-semibold">Already using JKTL Business?</h3>
              <p className="mt-3 text-sm leading-7 text-black/65">
                For account-specific help, sign in and use Help & Support in
                your workspace.
              </p>
              <a
                href="https://business.jktl.com.ng/login"
                className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Business sign in
              </a>
              <Link
                href="/resources/help-centre"
                className="mt-3 block text-sm underline underline-offset-4"
              >
                Browse public help guides
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <h2 className="text-2xl font-semibold">
          A few useful details before you enquire
        </h2>
        <div className="mt-7 grid gap-7 md:grid-cols-3">
          <div>
            <h3 className="font-semibold">How are ICT services priced?</h3>
            <p className="mt-3 text-sm leading-7 text-black/60">
              We quote against your requirements. Specifications, quantities,
              licensing terms, availability and installation affect the final
              scope and price.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">What should I include?</h3>
            <p className="mt-3 text-sm leading-7 text-black/60">
              For equipment and supplies, include the model, part code and
              quantity. For support, explain the problem, affected devices,
              location and preferred timing.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Where are the platform plans?</h3>
            <p className="mt-3 text-sm leading-7 text-black/60">
              JKTL Business has its own free and paid plans.{" "}
              <Link href="/pricing" className="underline underline-offset-4">
                Compare platform pricing
              </Link>
              , or{" "}
              <Link href="/templates" className="underline underline-offset-4">
                explore free website templates
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
