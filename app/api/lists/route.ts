import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const body = await request.json();
  const title = String(body.title || '').trim();
  const boardId = Number(body.boardId);

  if (!title || !boardId) {
    return NextResponse.json({ error: 'Title and boardId are required.' }, { status: 400 });
  }

  const order = (await prisma.list.count({ where: { boardId } })) + 1;
  const list = await prisma.list.create({
    data: { title, boardId, order },
  });

  return NextResponse.json(list, { status: 201 });
}
