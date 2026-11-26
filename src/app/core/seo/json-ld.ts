import { brand, faq, instagramUrl, locations, professional, site } from '../data/site-content';

/**
 * JSON-LD da home (AGENTS.md, seção 7).
 * Só dados reais: campos `null` ficam fora do schema. Sem Review/AggregateRating.
 */
export function buildHomeJsonLd(): object {
  const base = site.url ?? '';
  const orgId = `${base}/#organization`;
  const personId = `${base}/#person`;
  const instagram = instagramUrl();
  const sameAs = instagram ? [instagram] : undefined;

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: brand.displayName,
    ...(site.url && { url: `${site.url}/`, logo: `${site.url}/icon-512.png` }),
    ...(sameAs && { sameAs }),
    founder: { '@id': personId },
  };

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: professional.name,
    givenName: professional.givenName,
    familyName: professional.familyName,
    jobTitle: professional.title,
    knowsAbout: ['Harmonização facial', 'Estética facial', 'Odontologia estética', 'Odontologia'],
    worksFor: { '@id': orgId },
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'CRO-BA', value: '31264' },
      ...(professional.croDF ? [{ '@type': 'PropertyValue', propertyID: 'CRO-DF', value: professional.croDF }] : []),
    ],
    ...(sameAs && { sameAs }),
  };

  const dentists = locations.map((loc) => {
    const telephone = loc.whatsapp ? `+${loc.whatsapp}` : null;
    return {
      '@type': 'Dentist',
      '@id': `${base}/#${loc.id}`,
      name: `${professional.name} — ${brand.areas} | ${loc.city}`,
      parentOrganization: { '@id': orgId },
      employee: { '@id': personId },
      areaServed: { '@type': 'City', name: loc.city },
      ...(site.url && { url: `${site.url}/#atendimento`, image: `${site.url}${site.ogImage}` }),
      ...(loc.streetAddress && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: loc.streetAddress,
          addressLocality: loc.city,
          addressRegion: loc.state,
          addressCountry: 'BR',
          ...(loc.postalCode && { postalCode: loc.postalCode }),
        },
      }),
      ...(telephone && { telephone }),
      ...(loc.geo && { geo: { '@type': 'GeoCoordinates', latitude: loc.geo.latitude, longitude: loc.geo.longitude } }),
      ...(loc.directionsUrl && { hasMap: loc.directionsUrl }),
    };
  });

  const faqPage = {
    '@type': 'FAQPage',
    '@id': `${base}/#faq`,
    mainEntity: faq
      .filter((item) => item.enabled)
      .map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    name: brand.displayName,
    inLanguage: 'pt-BR',
    publisher: { '@id': orgId },
    ...(site.url && { url: `${site.url}/` }),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [website, organization, person, ...dentists, faqPage],
  };
}
