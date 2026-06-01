import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import NewBoardForm from '@/components/NewBoardForm';

async function getBoards() {
  return prisma.board.findMany({
    orderBy: { createdAt: 'desc' },
    include: { lists: true },
  });
}

export default async function HomePage() {
  const boards = await getBoards();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mb-10 flex flex-col gap-4 rounded-3xl bg-white p-8 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Treello</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Your kanban workspace.</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Create boards, organize lists, and manage cards with full-stack persistence using Prisma and SQLite.
            </p>
          </div>
          <NewBoardForm />
        </div>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Boards</h2>
            <span className="text-sm text-slate-500">{boards.length} board(s)</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {boards.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-slate-600 shadow-soft">
                No boards yet. Create a board to get started.
              </div>
            ) : (
              boards.map((board) => (
                <Link key={board.id} href={`/board/${board.id}`} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-slate-300">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xl font-semibold text-slate-900">{board.title}</h3>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600">
                      {board.lists.length} lists
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-500">Open the board to add lists and cards, then drag cards across lists.</p>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
