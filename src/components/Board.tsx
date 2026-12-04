import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { useMoveTask, useTasks } from "../hooks/useTasks.ts";
import { COLUMNS, type Status } from "../types.ts";
import { Column } from "./Column.tsx";

export function Board() {
  const { data: tasks = [], isPending, isError } = useTasks();
  const move = useMoveTask();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p role="alert">Tasks load fail</p>;

  function onDragEnd({ active, over }: DragEndEvent) {
    if (!over) return;
    const status = over.id as Status;
    const task = tasks.find((t) => t.id === active.id);
    if (task && task.status !== status) move.mutate({ id: task.id, status });
  }

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="board">
        {COLUMNS.map((c) => (
          <Column key={c.id} id={c.id} title={c.title} tasks={tasks.filter((t) => t.status === c.id)} />
        ))}
      </div>
    </DndContext>
  );
}