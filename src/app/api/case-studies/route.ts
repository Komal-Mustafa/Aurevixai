import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const caseStudySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  client: z.string().min(1, 'Client is required'),
  problem: z.string().min(1, 'Problem is required'),
  solution: z.string().min(1, 'Solution is required'),
  technology: z.string().min(1, 'Technology is required'),
  impact: z.string().min(1, 'Impact is required'),
  published: z.boolean().default(false),
});

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const isPublic = !session;

    const whereClause = isPublic ? { published: true } : {};

    const caseStudies = await prisma.caseStudy.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(caseStudies);
  } catch (error) {
    console.error('CaseStudy GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const validatedData = caseStudySchema.parse(body);
    const slug = validatedData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const caseStudy = await prisma.caseStudy.create({
      data: {
        ...validatedData,
        slug,
      },
    });

    return NextResponse.json({ success: true, caseStudy }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('CaseStudy POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
