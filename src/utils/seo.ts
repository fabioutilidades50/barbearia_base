import { business } from '../config/business';
import { type RouteId, routeToCanonicalPath } from '../hooks/useRouter';

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function syncPageSeo(route: RouteId): void {
  const pageMeta = business.seo.pages[route];
  const baseUrl = business.seo.siteUrl.replace(/\/+$/, '');
  const canonicalUrl = `${baseUrl}${routeToCanonicalPath(route)}`;

  document.title = pageMeta.title;
  setMetaContent('meta[name="description"]', pageMeta.description);
  setMetaContent('meta[property="og:site_name"]', business.brand.name);
  setMetaContent('meta[property="og:title"]', pageMeta.title);
  setMetaContent('meta[property="og:description"]', pageMeta.description);
  setMetaContent('meta[property="og:image"]', business.seo.ogImageUrl);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[name="twitter:title"]', pageMeta.title);
  setMetaContent('meta[name="twitter:description"]', pageMeta.description);
  setMetaContent('meta[name="twitter:image"]', business.seo.ogImageUrl);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }
}

export function injectBarberShopJsonLd(): void {
  const openingHoursSpecification = business.location.schedule
    .filter((entry) => entry.open && entry.close)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.schemaDay,
      opens: entry.open,
      closes: entry.close,
    }));

  const offers = business.servicesPage.menuGroups.flatMap((group) =>
    group.items.map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.description,
      },
      price: item.price.replace(/[^\d.,]/g, '').replace(',', '.'),
      priceCurrency: 'EUR',
    }))
  );

  const payload = {
    '@context': 'https://schema.org',
    '@type': 'BarberShop',
    name: business.brand.name,
    description: business.seo.pages.ritual.description,
    url: business.seo.siteUrl,
    image: business.seo.ogImageUrl,
    telephone: business.contact.phoneDisplay,
    email: business.contact.email,
    priceRange: business.seo.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.location.street,
      addressLocality: business.brand.city,
      postalCode: business.location.postalCode,
      addressCountry: business.location.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.location.geo.lat,
      longitude: business.location.geo.lng,
    },
    openingHoursSpecification,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: business.reviews.ratingValue,
      reviewCount: business.reviews.ratingCount,
      bestRating: 5,
    },
    sameAs: [business.contact.instagramUrl, business.location.mapsDirectUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: business.servicesPage.eyebrow,
      itemListElement: offers,
    },
  };

  let script = document.getElementById('barbershop-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'barbershop-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}
