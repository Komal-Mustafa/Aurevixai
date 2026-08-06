import { MetadataRoute } from 'next';
import prisma from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://aurevix.ai';

  let blogUrls: any[] = [];
  let caseStudyUrls: any[] = [];

  try {
    const posts = await prisma.blogPost.findMany({ where: { published: true } });
    const caseStudies = await prisma.caseStudy.findMany({ where: { published: true } });

    blogUrls = posts.map((post) => ({
      url: `${baseUrl}/insights/${post.slug}`,
      lastModified: post.updatedAt,
    }));

    caseStudyUrls = caseStudies.map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.id}`,
      lastModified: cs.updatedAt,
    }));
  } catch (error) {
    console.warn('Could not fetch dynamic routes for sitemap (database might not be connected yet)');
  }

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
