import type { Metadata } from "next";
import { SITE_ORIGIN } from "./routing.mjs";
/** Page canonicals are explicit: the root layout must never canonicalize a child to Home. */
export function pageMetadata(path: string, metadata: Metadata): Metadata {
  const title =
    typeof metadata.title === "string" ? metadata.title : "JK Technology Limited";
  const description =
    metadata.description ||
    "ICT services and business software from JK Technology Limited.";
  const url = new URL(path, SITE_ORIGIN).toString();
  return {
    ...metadata,
    description,
    alternates: { ...metadata.alternates, canonical: url },
    openGraph: {
      type: "website",
      siteName: "JK Technology Limited",
      locale: "en_NG",
      images: [{ url: `${SITE_ORIGIN}/logo.png`, width: 1080, height: 1080 }],
      ...metadata.openGraph,
      title,
      description,
      url,
    },
  };
}
