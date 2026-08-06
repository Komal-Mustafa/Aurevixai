import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const [
      totalContacts,
      unreadContacts,
      totalPosts,
      publishedPosts,
      totalCaseStudies,
      totalSubscribers,
    ] = await Promise.all([
      prisma.contact.count(),
      prisma.contact.count({ where: { read: false } }),
      prisma.blogPost.count(),
      prisma.blogPost.count({ where: { published: true } }),
      prisma.caseStudy.count(),
      prisma.subscriber.count({ where: { active: true } }),
    ]);

    return NextResponse.json({
      totalContacts,
      unreadContacts,
      totalPosts,
      publishedPosts,
      totalCaseStudies,
      totalSubscribers,
    });
  } catch (error) {
    console.error('Stats GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
