import { themeBootScript } from "@/components/theme/boot";
import { FeatureBadgeProvider } from "@/components/features/FeatureBadge";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "@/components/theme/theme.css";
import MarketingShell from "@/components/layout/MarketingShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jktl.com.ng"),
  title: {
    default: "JK Technology Limited | ICT Services & Business Software",
    template: "%s | JKTL",
  },
  description:
    "ICT equipment, software licensing and technical support from JK Technology Limited. Serving Yenagoa and Port Harcourt, with other locations by arrangement.",
  keywords:
    "ICT equipment Nigeria, IT support Yenagoa, software licensing Port Harcourt, printer maintenance, free website builder Nigeria, business invoicing software",
  authors: [{ name: "JK Technology Limited", url: "https://jktl.com.ng" }],
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/favicon-32.png",
  },
  openGraph: {
    title: "JK Technology Limited | ICT Services & Business Software",
    description:
      "Equipment supply, software licensing, installation, maintenance and JKTL Business tools for organisations and individuals.",
    siteName: "JK Technology Limited",
    locale: "en_NG",
    type: "website",
    images: [
      { url: "https://jktl.com.ng/logo.png", width: 1080, height: 1080 },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={plusJakartaSans.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <noscript><style>{`[data-reveal] { opacity: 1 !important; transform: none !important; }`}</style></noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "JK Technology Limited",
                alternateName: "JKTL",
                url: "https://jktl.com.ng",
                logo: "https://jktl.com.ng/logo.png",
                description:
                  "A Nigerian technology company providing ICT equipment, software licensing, technical support and business software.",
                foundingDate: "2025",
                sameAs: [],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "JK Technology Limited",
                url: "https://jktl.com.ng",
              },
            ]),
          }}
        />
        <LanguageProvider>
          <FeatureBadgeProvider>
            <MarketingShell>{children}</MarketingShell>
          </FeatureBadgeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
