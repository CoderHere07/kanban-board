import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App.tsx";

function renderApp() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>
  );
}

describe("Kanban board", () => {
  it("Loads tasks from the MSW and displays them in columns", async () => {
    renderApp();
    expect(await screen.findByText("Setup project")).toBeInTheDocument();
    expect(screen.getByText("Build UI")).toBeInTheDocument();
    expect(screen.getByText("Write docs")).toBeInTheDocument();
  });

  it("Adds a new task", async () => {
    renderApp();
    await screen.findByText("Setup project");

    await userEvent.type(screen.getByPlaceholderText("New task..."), "Learn MSW");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(await screen.findByText("Learn MSW")).toBeInTheDocument();
  });

  it("Deletes a task", async () => {
    renderApp();
    await screen.findByText("Setup project");

    await userEvent.click(screen.getByRole("button", { name: "Delete Setup project" }));

    await waitFor(() => expect(screen.queryByText("Setup project")).not.toBeInTheDocument());
  });

  it("Shows an error when adding a task fails and rolls back the optimistic update", async () => {
    renderApp();
    await screen.findByText("Setup project");

    await userEvent.type(screen.getByPlaceholderText("New task..."), "fail me");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/task adding failed/i);
    expect(screen.queryByText("fail me")).not.toBeInTheDocument();
  });
});