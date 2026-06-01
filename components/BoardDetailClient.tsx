'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

interface Card {
  id: number;
  title: string;
  description?: string | null;
  order: number;
  listId: number;
}

interface List {
  id: number;
  title: string;
  order: number;
  cards: Card[];
}

interface Board {
  id: number;
  title: string;
  lists: List[];
}

export default function BoardDetailClient({ board }: { board: Board }) {
  const [newListTitle, setNewListTitle] = useState('');
  const [cardTitle, setCardTitle] = useState<Record<number, string>>({});
  const [draggedCardId, setDraggedCardId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleListSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newListTitle.trim();
    if (!title) return;
    setLoading(true);

    await fetch('/api/lists', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, boardId: board.id }),
    });

    setNewListTitle('');
    setLoading(false);
    router.refresh();
  }

  async function handleCardSubmit(event: FormEvent<HTMLFormElement>, listId: number) {
    event.preventDefault();
    const title = cardTitle[listId]?.trim();
    if (!title) return;
    setLoading(true);

    await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, listId }),
    });

    setCardTitle((current) => ({ ...current, [listId]: '' }));
    setLoading(false);
    router.refresh();
  }

  async function handleDrop(event: React.DragEvent<HTMLDivElement>, targetListId: number) {
    event.preventDefault();
    if (draggedCardId == null) return;

    setLoading(true);
    await fetch(`/api/cards/${draggedCardId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ listId: targetListId }),
    });
    setLoading(false);
    setDraggedCardId(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-soft">
        <form onSubmit={handleListSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="text-sm font-medium text-slate-700">Add list</label>
          <input
            value={newListTitle}
            onChange={(event) => setNewListTitle(event.target.value)}
            placeholder="New list title"
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Create list
          </button>
        </form>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {board.lists.map((list) => (
          <div
            key={list.id}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => handleDrop(event, list.id)}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-soft transition hover:border-slate-300"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-900">{list.title}</h2>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                {list.cards.length} cards
              </span>
            </div>

            <div className="space-y-3">
              {list.cards.map((card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => setDraggedCardId(card.id)}
                  className="rounded-3xl bg-white p-4 shadow-soft transition hover:border-brand-200 hover:shadow-lg"
                >
                  <p className="font-medium text-slate-900">{card.title}</p>
                  {card.description ? <p className="mt-2 text-sm text-slate-600">{card.description}</p> : null}
                </div>
              ))}
            </div>

            <form onSubmit={(event) => handleCardSubmit(event, list.id)} className="mt-5 flex flex-col gap-3">
              <input
                value={cardTitle[list.id] ?? ''}
                onChange={(event) => setCardTitle((current) => ({ ...current, [list.id]: event.target.value }))}
                placeholder="Add a card"
                className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Saving…' : 'Add card'}
              </button>
            </form>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-500">Drag a card and drop it into another list to move it.</p>
    </div>
  );
}
