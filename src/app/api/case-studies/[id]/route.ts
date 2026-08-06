import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const caseStudySchema = z.object({
  title: z.string().min(1).optional(),
  client: z.string().min(1).optional(),
  problem: z.string().min(1).optional(),
  solution: z.string().min(1).optional(),
  technology: z.string().min(1).optional(),
  impact: z.string().min(1).optional(),
  published: z.boolean().optional(),
});

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const caseStudy = await prisma.caseStudy.findUnique({
      where: { id: params.id },
    });

    if (!caseStudy) return NextResponse.json({ error: 'Not Found' }, { status: 404 });

    const session = await getServerSession(authOptions);
    if (!session && !caseStudy.published) {
      return NextResponse.json({ error: 'Not Found' }, { status: 404 });
    }

    return NextResponse.json(caseStudy);
  } catch (error) {
    console.error('CaseStudy[id] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const validatedData = caseStudySchema.parse(body);

    let updateData: any = { ...validatedData };
    if (validatedData.title) {
      updateData.slug = validatedData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }

    const caseStudy = await prisma.caseStudy.update({
      where: { id: params.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, caseStudy });
  } catch (error) {
    console.error('CaseStudy[id] PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await prisma.caseStudy.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('CaseStudy[id] DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
