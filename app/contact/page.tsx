import ContactContent from "@/components/contact/ContactContent";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata("/contact", {
  title: "Request an ICT Quotation & Contact JKTL",
  description:
    "Request a quotation for ICT equipment, software licensing, installation or technical support. Contact JKTL for Yenagoa, Port Harcourt and other locations by arrangement.",
});
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const text = (key: string, max: number) =>
    typeof params[key] === "string"
      ? (params[key] as string).slice(0, max)
      : "";
  return (
    <ContactContent
      context={{
        service: text("service", 80),
        product: text("product", 80),
        plan: text("plan", 30),
        billing: params.billing === "monthly" ? "monthly" : "yearly",
      }}
    />
  );
}
