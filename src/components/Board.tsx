import { AnimatePresence } from "framer-motion";
import { useTasks } from "../hooks/useTasks.ts";
import { COLUMNS } from "../types.ts";
import { TaskCard } from "./TaskCard.tsx";

export function Board() {
  const { data: tasks = [], isPending, isError } = useTasks();

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p role="alert">Tasks loading failed</p>;

  return (
    <div className="board">
      {COLUMNS.map((col) => {
        const items = tasks.filter((t) => t.status === col.id);
        return (
          <section key={col.id} className="column">
            <h2>{col.title} ({items.length})</h2>
            <AnimatePresence initial={false}>
              {items.map((t) => <TaskCard key={t.id} task={t} />)}
            </AnimatePresence>
          </section>
        );
      })}
    </div>
  );
}