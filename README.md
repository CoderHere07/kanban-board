# Kanban Task Board

A simple Kanban board (To Do, In Progress, Done) built with React 19, React Query, dnd-kit, Framer Motion and a mocked API using MSW.

## Features

- **Add task form** using React 19 Actions (`useActionState` and `useFormStatus`), with validation (minimum 3 characters) and a pending state on the button
- **Online/offline indicator** using `useSyncExternalStore`
- **React Query** (`useMutation`) for adding, deleting and moving tasks, with **optimistic updates** and automatic rollback on error
- **Animations** on card add and remove with Framer Motion
- **Drag and drop** cards between columns with dnd-kit
- **Mocked REST API** with MSW (works in the browser and in tests)
- **Tests** with Vitest, React Testing Library and MSW

## Tech Stack

| Area | Library |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Server state | TanStack React Query |
| Drag and drop | @dnd-kit/core |
| Animation | Framer Motion |
| API mocking | MSW |
| Testing | Vitest, React Testing Library, jest-dom |

## Getting Started

```bash
git clone https://github.com/CoderHere07/kanban-board.git
cd kanban-board
npm install
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

### Run tests

```bash
npm test
```

Use `npm test -- --run` for a single run without watch mode.

## Project Structure

```
src/
├── components/
│   ├── AddTaskForm.tsx     # Form with useActionState + useFormStatus
│   ├── Board.tsx           # DndContext and columns
│   ├── Column.tsx          # Droppable column
│   ├── TaskCard.tsx        # Draggable, animated card
│   └── OnlineStatus.tsx    # Online/offline badge
├── hooks/
│   ├── useTasks.ts         # React Query hooks (optimistic updates)
│   └── useOnlineStatus.ts  # useSyncExternalStore hook
├── mocks/
│   ├── handlers.ts         # MSW request handlers
│   ├── browser.ts          # MSW worker (dev)
│   └── server.ts           # MSW server (tests)
├── test/setup.ts           # Vitest setup
├── api.ts                  # fetch functions
├── types.ts                # Task and Status types
├── App.tsx
├── App.test.tsx
└── main.tsx
```

## How It Works

- **Mock API:** MSW intercepts requests to `https://mock.api/tasks` (GET, POST, PATCH, DELETE). Data lives in memory and resets on page reload. A 700 ms delay is added in the browser so optimistic updates are easy to see.
- **Optimistic updates:** on add, delete or move, the cache is updated immediately. If the request fails, the previous state is restored. After every mutation the task list is refetched to stay in sync with the server.
- **Drag and drop:** dragging starts after moving 5px, so clicking the delete button still works. Cards that have not been saved yet (temporary ids) cannot be dragged.

## Try It Out

- **Optimistic add:** add a task and the card appears instantly, before the server responds.
- **Rollback:** add a task with the word `fail` in the title (for example `fail test`). The mock API returns a 500 error, the card disappears and an error message is shown.
- **Drag and drop:** drag a card to another column. The UI updates first, then syncs with the server.
- **Offline badge:** in DevTools, go to Network and select Offline. The badge changes to Offline.

## Tests

The tests run against the MSW mock server and cover:

1. Loading tasks and showing them in columns
2. Adding a new task
3. Deleting a task
4. Error handling and optimistic rollback when adding fails

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm test` | Run tests with Vitest |
| `npm run lint` | Run ESLint |

