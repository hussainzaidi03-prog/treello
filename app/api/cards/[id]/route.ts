import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface Params {
  params: { id: string };
}

export async function PUT(request: Request, { params }: Params) {
  const body = await request.json();
  const cardId = Number(params.id);
  const listId = Number(body.listId);

  if (!cardId || !listId) {
    return NextResponse.json({ error: 'Card id and listId are required.' }, { status: 400 });
  }

  const count = await prisma.card.count({ where: { listId } });
  const card = await prisma.card.update({
    where: { id: cardId },
    data: { listId, order: count + 1 },
  });

  return NextResponse.json(card);
}
