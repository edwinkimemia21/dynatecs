import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dynatecltd.com";
const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Dynatec Industrial Solutions Ltd";

export function buildMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const title = opts.title ? `${opts.title} — ${SITE_NAME}` : `${SITE_NAME} — Engineering Projects, Maintenance & Safety`;
  const description =
    opts.description ||
    "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions across manufacturing, energy and infrastructure. NCA Category 3, EBK-licensed, KEBS-certified.";
  const url = opts.path ? `${SITE_URL}${opts.path}` : SITE_URL;
  const image = opts.image || `${SITE_URL}/assets/images/meta.jpg`;

  return {
    title,
    description,
    keywords: opts.keywords,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: { email: false, address: false, telephone: false },
    openGraph: {
      siteName: SITE_NAME,
      title,
      description,
      type: opts.type || "website",
      url,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "en_KE",
      publishedTime: opts.publishedTime,
      modifiedTime: opts.modifiedTime,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@dynatecindustrial",
    },
    robots: opts.noIndex
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
        },
  };
}

export function jsonLdOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/images/logo.png`,
    image: `${SITE_URL}/assets/images/meta.jpg`,
    description: "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions.",
    telephone: "+254143293534",
    email: "info@dynatecltd.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Spur Mall, Ruiru, Off Thika Superhighway",
      addressLocality: "Ruiru",
      addressCountry: "KE",
    },
    sameAs: [
      "https://www.linkedin.com/company/dynatec-industrial-solutions",
      "https://www.facebook.com/dynatecindustrial",
      "https://www.instagram.com/dynatecindustrial",
      "https://twitter.com/dynatecindustrial",
    ],
  };
}

export function jsonLdBreadcrumb(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
}

export function jsonLdService(opts: { name: string; url: string; description?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    url: opts.url,
    description: opts.description,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Kenya" },
  };
}

export function jsonLdBlogPosting(opts: {
  headline: string;
  description: string;
  image: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.headline,
    description: opts.description,
    image: opts.image,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
  };
}
