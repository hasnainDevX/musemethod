import { SITE_URL } from "../lib/site";
import { BUSINESS, OFFERS } from "../lib/business";
import { faqs } from "../lib/faqs";

// Structured data (schema.org), so search engines and AI assistants know
// who Muse Method is, what it offers and from what price. Only facts that
// are also on the page. Nothing here is visible.
const Script = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
    }}
  />
);

const ORG = `${SITE_URL}/#organization`;
const PERSON = `${SITE_URL}/#amija`;

// On every page: the agency, its founder and the site
export const BusinessJsonLd = () => (
  <Script
    data={{
      "@graph": [
        {
          "@type": "Organization",
          "@id": ORG,
          name: BUSINESS.name,
          alternateName: "Muse Method",
          url: SITE_URL,
          logo: `${SITE_URL}/icon.png`,
          image: `${SITE_URL}/opengraph-image.jpg`,
          description: BUSINESS.summary,
          email: BUSINESS.email,
          telephone: BUSINESS.phone,
          sameAs: [BUSINESS.instagram],
          founder: { "@id": PERSON },
        },
        {
          "@type": "Person",
          "@id": PERSON,
          name: BUSINESS.founder,
          jobTitle: "Founder and social media strategist",
          url: `${SITE_URL}/about`,
          worksFor: { "@id": ORG },
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Muse Method",
          url: SITE_URL,
          inLanguage: "en-US",
          publisher: { "@id": ORG },
        },
      ],
    }}
  />
);

// Services page: each service with its starting price
export const ServicesJsonLd = () => (
  <Script
    data={{
      "@graph": OFFERS.map((offer) => ({
        "@type": "Service",
        name: offer.name,
        description: offer.text,
        url: `${SITE_URL}/services#${offer.id}`,
        provider: { "@id": ORG },
        offers: {
          "@type": "Offer",
          url: `${SITE_URL}/services#${offer.id}`,
          priceSpecification: {
            "@type": offer.monthly ? "UnitPriceSpecification" : "PriceSpecification",
            ...(offer.about ? { price: offer.price } : { minPrice: offer.price }),
            priceCurrency: "USD",
            ...(offer.monthly && { unitCode: "MON" }),
          },
        },
      })),
    }}
  />
);

// Home: the questions and answers in the FAQ
export const FaqJsonLd = () => (
  <Script
    data={{
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    }}
  />
);
