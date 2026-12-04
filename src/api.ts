import type { Status, Task } from "./types.ts";

export const API = "https://mock.api/tasks";

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export const fetchTasks = () => fetch(API).then((r) => json<Task[]>(r));

export const addTask = (title: string) =>
  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((r) => json<Task>(r));

export const deleteTask = async (id: string) => {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
};

export const moveTask = ({ id, status }: { id: string; status: Status }) =>
  fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  }).then((r) => json<Task>(r));