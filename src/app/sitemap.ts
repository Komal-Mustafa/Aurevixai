import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://aurevix.ai';

  const posts = await prisma.blogPost.findMany({ where: { published: true } });
  const caseStudies = await prisma.caseStudy.findMany({ where: { published: true } });

  const blogUrls = posts.map((post) => ({
    url: `${baseUrl}/insights/${post.slug}`,
    lastModified: post.updatedAt,
  }));

  const caseStudyUrls = caseStudies.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.id}`,
    lastModified: cs.updatedAt,
  }));

  const routes = [
    '',
    '/about',
    '/services',
    '/solutions',
    '/case-studies',
    '/insights',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  return [...routes, ...blogUrls, ...caseStudyUrls];
}
