import { OnlineStatus } from "./components/OnlineStatus.tsx";
import { AddTaskForm } from "./components/AddTaskForm.tsx";
import { Board } from "./components/Board.tsx";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Kanban Board</h1>
        <OnlineStatus />
      </header>
      <AddTaskForm />
      <Board />
    </div>
  );
}