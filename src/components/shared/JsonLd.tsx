import { SITE, LINKS } from "@/content/site";

/**
 * LocalBusiness / Restaurant structured data — injected once in <head>.
 * Uses the schema object from the project spec; NAP kept in sync with SITE.
 */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    image: `${SITE.url}/og-image.jpg`,
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    servesCuisine: [...SITE.cuisine, "Vegetarian"],
    priceRange: SITE.priceRange,
    description: SITE.description,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Plot No. 3, First Floor, MLU Manish Twin Plaza-2, Sector 11, Dwarka",
      addressLocality: "New Delhi",
      postalCode: "110075",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:00",
        closes: "23:00",
      },
    ],
    acceptsReservations: "True",
    hasMenu: `${SITE.url}/#menu`,
    sameAs: [LINKS.zomato, LINKS.swiggy, LINKS.magicpin, LINKS.district],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.4",
      reviewCount: "331",
    },
  };

  return (
    <script
      type="application/ld+json"
      // Schema is static and authored here, not user-supplied.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
