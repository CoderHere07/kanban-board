import { AnimatePresence } from "framer-motion";
import { useDroppable } from "@dnd-kit/core";
import type { Status, Task } from "../types.ts";
import { TaskCard } from "./TaskCard.tsx";

export function Column({ id, title, tasks }: { id: Status; title: string; tasks: Task[] }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <section ref={setNodeRef} className={`column ${isOver ? "over" : ""}`}>
      <h2>{title} ({tasks.length})</h2>
      <AnimatePresence initial={false}>
        {tasks.map((t) => <TaskCard key={t.id} task={t} />)}
      </AnimatePresence>
    </section>
  );
}