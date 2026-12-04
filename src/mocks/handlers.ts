import { http, HttpResponse, delay } from "msw";
import { API } from "../api.ts";
import type { Status, Task } from "../types.ts";

const seed = (): Task[] => [
  { id: "1", title: "Setup project", status: "todo" },
  { id: "2", title: "Build UI", status: "in-progress" },
  { id: "3", title: "Write docs", status: "done" },
];

let tasks = seed();
export const resetDb = () => (tasks = seed());

const wait = () => (import.meta.env.MODE === "test" ? Promise.resolve() : delay(700));

export const handlers = [
  http.get(API, async () => {
    await wait();
    return HttpResponse.json(tasks);
  }),

  http.post(API, async ({ request }) => {
    await wait();
    const { title } = (await request.json()) as { title: string };
    
    if (title.toLowerCase().includes("fail")) {
      return new HttpResponse(null, { status: 500 });
    }
    const task: Task = { id: crypto.randomUUID(), title, status: "todo" };
    tasks.push(task);
    return HttpResponse.json(task, { status: 201 });
  }),

  http.delete(`${API}/:id`, async ({ params }) => {
    await wait();
    tasks = tasks.filter((t) => t.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),

  http.patch(`${API}/:id`, async ({ params, request }) => {
    await wait();
    const { status } = (await request.json()) as { status: Status };
    const task = tasks.find((t) => t.id === params.id);
    if (!task) return new HttpResponse(null, { status: 404 });
    task.status = status;
    return HttpResponse.json(task);
  }),
];