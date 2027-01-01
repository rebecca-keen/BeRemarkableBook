import type { Guide } from "@/lib/guides";
import { siteConfig } from "@/lib/site-config";
import type { Workbook } from "@/lib/workbooks";

export type FaqItem = {
  question: string;
  answer: string;
};

const personId = `${siteConfig.url}/about#rebecca-keen`;
const bookId = `${siteConfig.url}/book#book`;

/** Short reference that ties other entries back to the full Person entry. */
const authorRef = {
  "@type": "Person",
  "@id": personId,
  name: siteConfig.author.name,
  url: `${siteConfig.url}/about`,
};

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    founder: { "@id": personId },
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.author.name,
    url: `${siteConfig.url}/about`,
    jobTitle: siteConfig.author.title,
    description: siteConfig.author.bio,
    knowsAbout: siteConfig.author.expertise,
    email: siteConfig.email,
    sameAs: [siteConfig.author.linkedin, siteConfig.author.substack],
  };
}

export function getBookSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": bookId,
    name: siteConfig.book.name,
    description: siteConfig.book.description,
    url: `${siteConfig.url}/book`,
    author: authorRef,
    genre: ["Communication Skills", "Presentation Skills", "Careers"],
    inLanguage: "en-US",
    ...(siteConfig.book.buyUrl ? {} : { creativeWorkStatus: "Forthcoming" }),
  };
}

export function getProfileSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${siteConfig.url}/about`,
    mainEntity: getPersonSchema(),
  };
}

/** The live program, described on the page found at `path`. */
export function getProgramSchema(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "The Remarkable Presentation",
    serviceType: "Storytelling and presentation skills training",
    description:
      "A 5-day storytelling and presentation skills program, about 90 minutes a day, for universities, interns, new hires, and teams. Also offered as a workshop or a talk.",
    url: `${siteConfig.url}${path}`,
    provider: authorRef,
  };
}

export function getFaqSchema(faqItems: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getArticleSchema(guide: Guide) {
  const url = `${siteConfig.url}/guides/${guide.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url,
    datePublished: guide.publishedAt,
    dateModified: guide.publishedAt,
    image: `${siteConfig.url}/opengraph-image`,
    author: authorRef,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: guide.capability,
    keywords: [
      guide.capability.toLowerCase(),
      "professional development",
      "skill development",
      "early career",
      "job changers",
      "experienced professionals",
    ],
    inLanguage: "en-US",
  };
}

export function getWorkbookProductSchema(
  workbook: Workbook,
  checkoutAvailable: boolean,
) {
  const url = `${siteConfig.url}/workbooks/${workbook.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: workbook.title,
    description: workbook.description,
    url,
    image: `${siteConfig.url}/opengraph-image`,
    category: workbook.capability,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    ...(checkoutAvailable
      ? {
          offers: {
            "@type": "Offer",
            url,
            price: workbook.priceUsd.toFixed(2),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            seller: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
            },
          },
        }
      : {}),
  };
}

export function getStructuredDataGraph(faqItems: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      getWebSiteSchema(),
      getPersonSchema(),
      getBookSchema(),
      getFaqSchema(faqItems),
    ],
  };
}
