// Shared details for search engines: structured data (JSON-LD) and the sitemap.
export const SITE = 'https://esmestudiotemplates.com';

// The site rebuilds every time something changes, so the build time is the "last updated" date
export const BUILD_DATE = new Date().toISOString();

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Esmé Studio',
  url: SITE,
  logo: `${SITE}/apple-touch-icon.png`,
  email: 'esmestudio.info@gmail.com',
  description:
    'Esmé Studio creates timeless Canva templates for entrepreneurs, coaches, creatives and influencers, designed to be easy to edit and so polished it looks like you hired a designer.',
  founder: { '@type': 'Person', name: 'Serena Tyrrell' },
  address: { '@type': 'PostalAddress', addressLocality: 'Montreal', addressRegion: 'QC', addressCountry: 'CA' },
  sameAs: ['https://www.instagram.com/esmestudiotemplates', 'https://ca.pinterest.com/esmestudiotemplates'],
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Esmé Studio',
  url: SITE,
  publisher: { '@id': `${SITE}/#organization` },
  inLanguage: 'en',
};

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});
