import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || 'https://ahmedhassandesigns.com';
  const lastModified = new Date();

  const staticRoutes = ['', '/projects', '/films', '/services', '/about', '/contact'].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1.0 : 0.85,
      alternates: {
        languages: {
          en: `${baseUrl}${route}`,
          ar: `${baseUrl}${route}?lang=ar`,
        },
      },
    })
  );

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
    alternates: {
      languages: {
        en: `${baseUrl}/projects/${project.slug}`,
        ar: `${baseUrl}/projects/${project.slug}?lang=ar`,
      },
    },
  }));

  return [...staticRoutes, ...projectRoutes];
}
