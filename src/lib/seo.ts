import type { Metadata } from "next";
import { site } from "@content/site";
import type { Program } from "@content/programs";

export function pageMetadata({ title, description, path = "/" }: { title: string; description: string; path?: string }): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, locale: site.locale, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const orgJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  email: site.contactEmail,
  description: site.description,
});

export const courseJsonLd = (p: Program) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name: p.name,
  description: p.seoDescription,
  url: `${site.url}/${p.slug}`,
  provider: { "@type": "Organization", name: site.name, sameAs: site.url },
  inLanguage: "en-IN",
  hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: p.duration },
  ...(p.priceInr !== null
    ? { offers: { "@type": "Offer", price: p.priceInr, priceCurrency: "INR", category: "Paid", url: `${site.url}/${p.slug}` } }
    : { isAccessibleForFree: true }),
});

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Escapes < so JSON-LD can't break out of its script tag. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
