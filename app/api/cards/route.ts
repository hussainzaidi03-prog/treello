import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const body = await request.json();
  const title = String(body.title || '').trim();
  const listId = Number(body.listId);

  if (!title || !listId) {
    return NextResponse.json({ error: 'Title and listId are required.' }, { status: 400 });
  }

  const order = (await prisma.card.count({ where: { listId } })) + 1;
  const card = await prisma.card.create({
    data: { title, listId, order },
  });

  return NextResponse.json(card, { status: 201 });
}
