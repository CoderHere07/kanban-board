import { motion } from "framer-motion";
import { useDraggable } from "@dnd-kit/core";
import { useDeleteTask } from "../hooks/useTasks.ts";
import type { Task } from "../types.ts";

export function TaskCard({ task }: { task: Task }) {
  const del = useDeleteTask();
  const isTemp = task.id.startsWith("temp-");
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    disabled: isTemp,
  });

  return (
    <div
      ref={setNodeRef}
      className="drag-wrap"
      style={{
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        opacity: isDragging ? 0.6 : 1,
        position: "relative",
        zIndex: isDragging ? 10 : undefined,
      }}
      {...listeners}
      {...attributes}
    >
      <motion.div
        className="card"
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.2 }}
      >
        <span>{task.title}</span>
        <button aria-label={`Delete ${task.title}`} disabled={isTemp} onClick={() => del.mutate(task.id)}>
          ✕
        </button>
      </motion.div>
    </div>
  );
}