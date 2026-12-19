import { LINKS, SERVICES, content } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const sameAs = [
  LINKS.telegram,
  LINKS.instagram,
  LINKS.github,
  "https://sellers-analytics-landing.vercel.app/",
];

const areaServed = [
  { "@type": "Country", name: "Belarus" },
  { "@type": "Country", name: "Russia" },
];

function usdAmounts(label: string) {
  return [...label.matchAll(/\$(\d+(?:[.,]\d+)?)/g)].map((match) => Number(match[1].replace(",", ".")));
}

function offerFor(name: string, description: string, priceLabel: string) {
  const amounts = usdAmounts(priceLabel);
  const free = /бесплатно|free/i.test(priceLabel);
  const specification =
    amounts.length >= 2
      ? {
          "@type": "PriceSpecification",
          minPrice: amounts[0],
          maxPrice: amounts[1],
          priceCurrency: "USD",
        }
      : amounts.length === 1
        ? {
            "@type": "UnitPriceSpecification",
            minPrice: amounts[0],
            priceCurrency: "USD",
          }
        : free
          ? { "@type": "PriceSpecification", price: 0, priceCurrency: "USD" }
          : null;

  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
      description,
      areaServed,
      provider: { "@type": "Person", name: "Татьяна Яновская" },
    },
    priceCurrency: "USD",
    ...(specification ? { priceSpecification: specification } : {}),
    description: priceLabel,
  };
}

const listed = SERVICES.filter((service) => service.visible && service.inPriceList !== false && service.ru.title);

const offers = listed.flatMap((service) => {
  const lines = service.lines?.ru;
  if (!lines) {
    return [offerFor(service.ru.title, service.ru.summary, service.price.ru)];
  }
  return lines.map((line) => offerFor(`${service.ru.title}: ${line.label}`, service.ru.summary, line.amount));
});

const questions = [...content.ru.faq.items, ...content.ru.aiOffer.questions];

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Татьяна Яновская",
      alternateName: "Tatsiana Yanovskaya",
      url: SITE_URL,
      email: LINKS.emailRaw,
      image: `${SITE_URL}/portrait.webp`,
      jobTitle: "Разработка сайтов, Telegram-ботов и внедрение ИИ",
      sameAs,
      knowsLanguage: ["ru", "en"],
      areaServed,
    },
    {
      "@type": "ProfessionalService",
      name: "Татьяна Яновская",
      url: SITE_URL,
      email: LINKS.emailRaw,
      image: `${SITE_URL}/og.png`,
      description: content.ru.meta.description,
      sameAs,
      areaServed,
      availableLanguage: ["Russian", "English"],
      founder: { "@type": "Person", name: "Татьяна Яновская", url: SITE_URL },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги Татьяны Яновской",
        itemListElement: offers,
      },
    },
    {
      "@type": "FAQPage",
      url: SITE_URL,
      mainEntity: questions.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};
