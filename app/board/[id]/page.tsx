import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import BoardDetailClient from '@/components/BoardDetailClient';

interface PageProps {
  params: { id: string };
}

async function getBoard(id: number) {
  return prisma.board.findUnique({
    where: { id },
    include: {
      lists: {
        orderBy: { order: 'asc' },
        include: { cards: { orderBy: { order: 'asc' } } },
      },
    },
  });
}

export default async function BoardPage({ params }: PageProps) {
  const boardId = Number(params.id);
  const board = await getBoard(boardId);

  if (!board) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Board</p>
              <h1 className="mt-2 text-4xl font-semibold text-slate-900">{board.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Organize your workflow with lists and cards. Drag cards between lists to move them through your process.
              </p>
            </div>
            <a
              href="/"
              className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Back to boards
            </a>
          </div>
        </div>

        <BoardDetailClient board={board} />
      </div>
    </main>
  );
}
