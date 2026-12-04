import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addTask, deleteTask, fetchTasks, moveTask } from "../api.ts";
import type { Status, Task } from "../types.ts";

const KEY = ["tasks"];
type Ctx = { prev?: Task[] };

function optimistic<V>(qc: QueryClient, update: (old: Task[], v: V) => Task[]) {
  return {
    onMutate: async (v: V): Promise<Ctx> => {
      await qc.cancelQueries({ queryKey: KEY });
      const prev = qc.getQueryData<Task[]>(KEY);
      qc.setQueryData<Task[]>(KEY, (old) => update(old ?? [], v));
      return { prev };
    },
    onError: (_e: Error, _v: V, ctx?: Ctx) => {
      if (ctx?.prev) qc.setQueryData(KEY, ctx.prev);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: KEY }),
  };
}

export const useTasks = () => useQuery({ queryKey: KEY, queryFn: fetchTasks });

export function useAddTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addTask,
    ...optimistic<string>(qc, (old, title) => [
      ...old,
      { id: `temp-${Date.now()}`, title, status: "todo" },
    ]),
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    ...optimistic<string>(qc, (old, id) => old.filter((t) => t.id !== id)),
  });
}

export function useMoveTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: moveTask,
    ...optimistic<{ id: string; status: Status }>(qc, (old, { id, status }) =>
      old.map((t) => (t.id === id ? { ...t, status } : t))
    ),
  });
}