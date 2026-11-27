import { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';
import { TOOLS } from '@/data/tools';
import { CATEGORIES } from '@/data/categories';
import { COMPARISONS } from '@/data/comparisons';
import { ALTERNATIVES } from '@/data/alternatives';
import { ARTICLES } from '@/data/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = '2026-11-27';

  // Static Core Routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(`/`),
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: absoluteUrl(`/tools/`),
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: absoluteUrl(`/category/`),
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl(`/compare/`),
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl(`/alternatives/`),
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl(`/guides/`),
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl(`/about/`),
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl(`/editorial-policy/`),
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl(`/contact/`),
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: absoluteUrl(`/privacy/`),
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: absoluteUrl(`/terms/`),
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Dynamic Category Routes
  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: absoluteUrl(`/category/${cat.slug}/`),
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // Dynamic Tool Detail Routes
  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: absoluteUrl(`/tools/${tool.slug}/`),
    lastModified: tool.lastVerifiedDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  // Dynamic Comparison Routes
  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISONS.map((comp) => ({
    url: absoluteUrl(`/compare/${comp.slug}/`),
    lastModified: comp.lastVerifiedDate,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Dynamic Alternative Routes
  const alternativeRoutes: MetadataRoute.Sitemap = ALTERNATIVES.map((alt) => ({
    url: absoluteUrl(`/alternatives/${alt.slug}/`),
    lastModified: alt.lastVerifiedDate,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Dynamic Guide Articles Routes
  const guideRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: absoluteUrl(`/guides/${article.slug}/`),
    lastModified: article.lastUpdatedDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...toolRoutes,
    ...comparisonRoutes,
    ...alternativeRoutes,
    ...guideRoutes,
  ];
}
