import { getProducts } from "./catalog";
import { company } from "./config";
import { getDomains } from "./domains";
import type { Language } from "./i18n";
import { localLink, type SitePage } from "./routing";

// Référencement : balises <head> d’une page (titre, description, canonique,
// versions FR/EN, Open Graph, données structurées). Même source pour le
// pré-rendu (scripts/prerender.mjs) et pour le navigateur (i18n.ts).

export const SITE_URL = company.website;
export const OG_IMAGE = "/images/og-alyad.jpg";

export type PageHead = {
  language: Language;
  title: string;
  description: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  organization: Record<string, unknown>;
  structured: Record<string, unknown>;
};

const pagePaths: Record<SitePage, string> = {
  home: "/",
  solutions: "/solutions",
  resources: "/ressources",
  company: "/societe",
};

function pageUrl(page: SitePage, language: Language, category?: string) {
  return (
    SITE_URL +
    localLink(pagePaths[page], language, category ? { categorie: category } : {})
  );
}

export function organizationData(language: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SITE_URL + "/#organization",
    name: company.name,
    legalName: company.legalName,
    url: SITE_URL + "/",
    logo: SITE_URL + "/images/alyad-logo.webp",
    image: SITE_URL + OG_IMAGE,
    description:
      language === "en"
        ? "Cybersecurity, data centers, telecommunications, water and healthcare solutions in Dakar, Senegal."
        : "Solutions de cybersécurité, data centers, télécommunications, eau et santé à Dakar, au Sénégal.",
    telephone: company.phone,
    ...(company.email ? { email: company.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.streetAddress,
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    areaServed: { "@type": "Country", name: "Senegal" },
    identifier: [
      {
        "@type": "PropertyValue",
        name: "Registre du commerce",
        value: company.registration,
      },
      { "@type": "PropertyValue", name: "NINEA", value: company.ninea },
    ],
  };
}

export function pageHead(
  language: Language,
  page: SitePage,
  category = "",
): PageHead {
  const en = language === "en";
  const domains = getDomains(language);
  const products = getProducts(language);
  const domain =
    page === "solutions" ? domains.find((d) => d.id === category) : undefined;
  const base = en
    ? `${company.name} | Cybersecurity, data centers, telecoms, water & healthcare`
    : `${company.name} | Cybersécurité, data centers, télécoms, eau & santé`;
  const pageName = {
    home: "",
    solutions: en ? "Our solutions" : "Nos solutions",
    resources: en ? "Resources" : "Ressources",
    company: en ? "Our company" : "La société",
  }[page];
  const title = domain
    ? `${domain.name}${en ? ": our solutions" : " : nos solutions"} | ${company.name}`
    : pageName
      ? `${pageName} — ${base}`
      : base;
  const listed = domain
    ? products.filter((p) => p.category === domain.id)
    : products;
  const description = domain
    ? `${domain.headline} ${domain.text} ${listed.length} ${en ? "solutions in Dakar, Senegal." : "solutions à Dakar, au Sénégal."}`
    : {
        home: en
          ? "ALYAD-DEVELOPPEMENT in Dakar: cybersecurity, data center infrastructure, telecommunications, water and healthcare solutions for your business."
          : "ALYAD-DEVELOPPEMENT à Dakar : cybersécurité, infrastructures data center, télécommunications, eau et santé au Sénégal.",
        solutions: en
          ? `${products.length} solutions in cybersecurity, data centers, telecommunications, water and healthcare, offered in Dakar by ALYAD-DEVELOPPEMENT. Needs assessment and quotation.`
          : `${products.length} solutions en cybersécurité, data centers, télécommunications, eau et santé, proposées à Dakar par ALYAD-DEVELOPPEMENT. Étude de votre besoin et devis.`,
        resources: en
          ? "ALYAD-DEVELOPPEMENT guides and resources to prepare your cybersecurity, infrastructure, water and healthcare projects."
          : "Guides et ressources ALYAD-DEVELOPPEMENT pour préparer vos projets de cybersécurité, d’infrastructures, d’eau et de santé.",
        company: en
          ? "ALYAD-DEVELOPPEMENT « AD » SUARL, 72 Ngor Virage in Dakar: identity, team, areas of expertise and contact details."
          : "ALYAD-DEVELOPPEMENT « AD » SUARL, n° 72 Ngor Virage à Dakar : identité, équipe, domaines d’expertise et coordonnées.",
      }[page];
  const cat = domain?.id;
  const canonical = pageUrl(page, language, cat);
  const alternates = [
    { hreflang: "fr", href: pageUrl(page, "fr", cat) },
    { hreflang: "en", href: pageUrl(page, "en", cat) },
    { hreflang: "x-default", href: pageUrl(page, "fr", cat) },
  ];
  const organizationRef = { "@id": SITE_URL + "/#organization" };
  const structured =
    page === "solutions"
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: domain ? domain.name : pageName,
          url: canonical,
          numberOfItems: listed.length,
          itemListElement: listed.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: p.name,
              description: p.text,
              serviceType: domains.find((d) => d.id === p.category)?.name,
              provider: organizationRef,
              areaServed: { "@type": "Country", name: "Senegal" },
              url:
                SITE_URL + localLink("/solutions", language, { fiche: p.id }),
            },
          })),
        }
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          url: canonical,
          inLanguage: language,
          isPartOf: {
            "@type": "WebSite",
            name: company.name,
            url: SITE_URL + "/",
            publisher: organizationRef,
          },
        };
  return {
    language,
    title,
    description,
    canonical,
    alternates,
    organization: organizationData(language),
    structured,
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function jsonScript(id: string, data: unknown) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" id="${id}" data-seo>${json}</script>`;
}

/** Balises <head> sous forme de texte, marquées data-seo. */
export function renderHead(head: PageHead) {
  const e = escapeHtml;
  const image = SITE_URL + OG_IMAGE;
  return [
    `<title data-seo>${e(head.title)}</title>`,
    `<meta name="description" content="${e(head.description)}" data-seo />`,
    `<link rel="canonical" href="${e(head.canonical)}" data-seo />`,
    ...head.alternates.map(
      (a) =>
        `<link rel="alternate" hreflang="${a.hreflang}" href="${e(a.href)}" data-seo />`,
    ),
    `<meta property="og:type" content="website" data-seo />`,
    `<meta property="og:site_name" content="${e(company.name)}" data-seo />`,
    `<meta property="og:locale" content="${head.language === "en" ? "en_US" : "fr_FR"}" data-seo />`,
    `<meta property="og:title" content="${e(head.title)}" data-seo />`,
    `<meta property="og:description" content="${e(head.description)}" data-seo />`,
    `<meta property="og:url" content="${e(head.canonical)}" data-seo />`,
    `<meta property="og:image" content="${e(image)}" data-seo />`,
    `<meta property="og:image:width" content="1200" data-seo />`,
    `<meta property="og:image:height" content="630" data-seo />`,
    `<meta name="twitter:card" content="summary_large_image" data-seo />`,
    jsonScript("company-structured-data", head.organization),
    jsonScript("page-structured-data", head.structured),
  ].join("\n    ");
}
