# Treello

A Trello-style kanban board built with Next.js, TypeScript, Tailwind CSS, and Prisma + SQLite.

## Features

- Boards, lists, and cards
- Full-stack persistence with Prisma + SQLite
- Server-side board loading
- Create boards, add lists, and add cards

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run Prisma migrations and generate the client:

```bash
npx prisma migrate dev --name init
```

3. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.
