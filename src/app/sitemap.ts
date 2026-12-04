import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://travel.meetprerna.com',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
