import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useAddTask } from "../hooks/useTasks.ts";

type FormState = { error: string | null; title: string };

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Adding..." : "Add"}</button>;
}

export function AddTaskForm() {
  const add = useAddTask();

  const [state, formAction] = useActionState(
    async (_prev: FormState, formData: FormData): Promise<FormState> => {
      const title = String(formData.get("title") ?? "").trim();
      if (title.length < 3) return { error: "Atleast 3 character", title };
      try {
        await add.mutateAsync(title);
        return { error: null, title: "" };
      } catch {
        return { error: "Task adding failed", title };
      }
    },
    { error: null, title: "" }
  );

  return (
    <form action={formAction} className="add-form">
      <input name="title" placeholder="New task..." defaultValue={state.title} />
      <SubmitButton />
      {state.error && <p role="alert" className="error">{state.error}</p>}
    </form>
  );
}