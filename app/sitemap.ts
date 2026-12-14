import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.chefirinauae.com'
  
  const routes = [
    '',
    '/about',
    '/contact',
    '/services',
    '/services/event-catering',
    '/services/private-chef',
    '/services/food-delivery',
    '/services/corporate-catering',
    '/career',
    '/terms',
    '/privacy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  return routes
} 