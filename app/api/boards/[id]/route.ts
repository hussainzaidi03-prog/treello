import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

interface Params {
  params: { id: string };
}

export async function GET(_request: Request, { params }: Params) {
  const boardId = Number(params.id);
  const board = await prisma.board.findUnique({
    where: { id: boardId },
    include: {
      lists: {
        orderBy: { order: 'asc' },
        include: { cards: { orderBy: { order: 'asc' } } },
      },
    },
  });

  if (!board) {
    return NextResponse.json({ error: 'Board not found.' }, { status: 404 });
  }

  return NextResponse.json(board);
}
