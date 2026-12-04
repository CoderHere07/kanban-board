import { motion } from "framer-motion";
import { useDeleteTask } from "../hooks/useTasks";
import type { Task } from "../types.ts";

export function TaskCard({ task }: { task: Task }) {
  const del = useDeleteTask();
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, scale: 0.9, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2 }}
    >
      <span>{task.title}</span>
      <button aria-label={`Delete ${task.title}`} onClick={() => del.mutate(task.id)}>✕</button>
    </motion.div>
  );
}