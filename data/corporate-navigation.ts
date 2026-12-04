import { ictServices } from "./ict-services";
import { navigation, type NavigationMenu } from "./navigation";

export type CorporateMenuKey = "services" | "business";
export const corporateLinks = [
  { href: "/", title: "Home" },
  { href: "/industries", title: "Industries" },
  { href: "/case-studies", title: "Projects" },
  { href: "/about", title: "About" },
  { href: "/contact", title: "Contact" },
];
const serviceItems = ictServices.map((service) => ({
  title: service.name,
  description: service.summary,
  href: `/services/${service.slug}`,
}));
export const corporateNavigation: Record<CorporateMenuKey, NavigationMenu> = {
  services: {
    label: "Services",
    groups: [
      { title: "Supply & deployment", items: serviceItems.slice(0, 3) },
      { title: "Support & software", items: serviceItems.slice(3) },
    ],
    aside: {
      title: "JKTL ICT Services",
      items: [
        {
          title: "Explore all services",
          description:
            "Equipment, software licensing, installation and ongoing support.",
          href: "/services",
        },
        {
          title: "Request a quotation",
          description:
            "Share your requirements, quantities, location and preferred timing.",
          href: "/contact#quotation",
        },
      ],
    },
    footer: {
      title: "Discuss your requirements",
      description:
        "Focused on Yenagoa and Port Harcourt. Other locations by arrangement.",
      href: "/contact#quotation",
    },
  },
  business: {
    label: "JKTL Business",
    groups: [
      {
        title: "Websites & business tools",
        items: [
          {
            title: "Open JKTL Business",
            description:
              "Websites, invoices, appointments, customers and payments in one platform.",
            href: "https://business.jktl.com.ng",
          },
          ...navigation.product.groups[0].items.slice(0, 4),
          {
            title: "All business tools",
            description:
              "Customer records, bookings, stock, expenses and reporting.",
            href: "/products/business-tools",
          },
        ],
      },
      {
        title: "Plans & essentials",
        items: [
          {
            title: "Plans & pricing",
            description: "Compare free and paid JKTL Business plans.",
            href: "/pricing",
          },
          ...navigation.product.aside.items,
          {
            title: "How it works",
            description: "Your first steps with JKTL Business.",
            href: "/how-it-works",
          },
          {
            title: "Business sign in",
            description: "Continue with your existing account.",
            href: "https://business.jktl.com.ng/login",
          },
        ],
      },
    ],
    aside: {
      title: "Resources & community",
      items: [
        {
          title: "Help & guides",
          description: "Find answers and contact support.",
          href: "/resources/help-centre",
        },
        {
          title: "Articles & updates",
          description: "Practical guidance and company news.",
          href: "/blog",
        },
        {
          title: "JKTL Partners",
          description: "Offer JKTL-powered services to your clients.",
          href: "/partners",
        },
        {
          title: "JKTL Affiliates",
          description: "Learn about referring businesses to JKTL.",
          href: "/affiliates",
        },
      ],
    },
    footer: navigation.product.footer,
  },
};
