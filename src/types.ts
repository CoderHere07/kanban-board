export type Status = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: Status;
}

export const COLUMNS: { id: Status; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];