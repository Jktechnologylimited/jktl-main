import { getIctService } from "@/data/ict-services";

const clean = (value: unknown, max: number, required = true) =>
  typeof value === "string" &&
  value.trim().length <= max &&
  (!required || value.trim().length > 0) &&
  !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)
    ? value.trim()
    : null;

/** Only the public quotation fields are accepted; recipient and service names are server-owned. */
export function quotationRequest(body: Record<string, unknown>) {
  const name = clean(body.name, 120),
    email = clean(body.email, 254);
  const phone = clean(body.phone, 40),
    location = clean(body.location, 160);
  const organisation = clean(body.businessName ?? "", 200, false);
  const message = clean(body.message, 5000);
  const serviceId = clean(body.service, 80);
  const service = serviceId ? getIctService(serviceId) : undefined;
  if (
    !name ||
    !email ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    !phone ||
    !/^[+()\d\s.-]+$/.test(phone) ||
    phone.replace(/\D/g, "").length < 7 ||
    !location ||
    organisation === null ||
    !message ||
    (!service && serviceId !== "general-enquiry") ||
    body.website
  )
    return null;
  const context: Record<string, string> = {};
  for (const [field, max] of [
    ["product", 80],
    ["plan", 30],
    ["billing", 20],
  ] as const) {
    const value = clean(body[field] ?? "", max, false);
    if (value === null) return null;
    if (value) context[field] = value;
  }
  return {
    name,
    email: email.toLowerCase(),
    phone,
    businessName: organisation,
    service: service?.name ?? "General enquiry",
    message,
    source: "contact",
    meta: {
      type: "ict-quotation",
      serviceId: service?.slug ?? "general-enquiry",
      location,
      ...context,
    },
  };
}
