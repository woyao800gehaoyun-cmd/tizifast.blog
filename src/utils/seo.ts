import { SITE } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildAbsoluteUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean.endsWith('/') || clean.includes('.') ? clean : `${clean}/`;
  return `${SITE.domain}${withSlash}`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.brandName,
    alternateName: SITE.brandEn,
    url: `${SITE.domain}/`,
    logo: `${SITE.domain}/favicon.svg`,
    slogan: SITE.slogan,
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.brandName,
    url: `${SITE.domain}/`,
    inLanguage: SITE.locale,
    description: SITE.homeDescription,
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.url),
    })),
  };
}

export function buildFaqJsonLd(faq: { q: string; a: string }[]) {
  if (!faq.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildItemListJsonLd(
  name: string,
  items: { name: string; url: string; description?: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: buildAbsoluteUrl(item.url),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildHowToJsonLd(
  name: string,
  description: string,
  steps: { name: string; text: string }[]
) {
  if (!steps.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export function buildArticleJsonLd(opts: {
  type: 'Article' | 'BlogPosting';
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type,
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: buildAbsoluteUrl(opts.url),
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    inLanguage: SITE.locale,
    author: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: `${SITE.domain}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.brandName,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/favicon.svg`,
      },
    },
    image: `${SITE.domain}${SITE.ogImage}`,
  };
}
