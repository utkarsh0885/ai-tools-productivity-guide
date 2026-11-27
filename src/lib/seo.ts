import { Metadata } from 'next';

export const SITE_CONFIG = {
  name: 'AI Tools & Productivity Guide',
  shortName: 'AI Tools Guide',
  description: 'A verified, non-commercial educational directory helping students, researchers, and professionals discover useful AI tools with transparent free-tier information.',
  url: 'https://ai-tools-productivity-guide.vercel.app', // Production default
  ogImage: '/images/og-default.png',
  logo: '/images/logo.png',
  author: 'Independent Educational SEO Project',
  links: {
    github: 'https://github.com',
  }
};

/** Removes a trailing slash (except for the root) so canonical URLs match the
 *  URLs Next.js actually serves (trailingSlash is false), avoiding 308 redirects. */
export function normalizePath(path: string): string {
  const withLead = path.startsWith('/') ? path : `/${path}`;
  return withLead.length > 1 ? withLead.replace(/\/+$/, '') : withLead;
}

export function absoluteUrl(path: string): string {
  const clean = normalizePath(path);
  return clean === '/' ? `${SITE_CONFIG.url}/` : `${SITE_CONFIG.url}${clean}`;
}

const BRAND_SUFFIX = ` | ${SITE_CONFIG.shortName}`;
const MAX_TITLE_LENGTH = 60;

/** Builds the <title>: strips any brand suffix the caller added, then appends the
 *  short brand only when the whole title still fits in 60 characters. */
export function buildTitle(title: string): string {
  const base = title
    .replace(/\s*\|\s*AI Tools (& Productivity )?Guide\s*$/i, '')
    .trim();
  const branded = `${base}${BRAND_SUFFIX}`;
  return branded.length <= MAX_TITLE_LENGTH ? branded : base;
}

const MAX_DESCRIPTION_LENGTH = 155;

/** Keeps meta descriptions within ~155 characters, cutting at a word boundary. */
export function buildDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= MAX_DESCRIPTION_LENGTH) return clean;
  const cut = clean.slice(0, MAX_DESCRIPTION_LENGTH - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:\-–—]$/, '')}…`;
}

export function constructMetadata({
  title,
  description = SITE_CONFIG.description,
  canonicalPath = '',
  ogType = 'website',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
} = {}): Metadata {
  const fullTitle = title
    ? buildTitle(title)
    : 'Best Free AI Tools for Students | AI Tools Guide';

  const canonicalUrl = absoluteUrl(canonicalPath);
  description = buildDescription(description);

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      type: ogType,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
