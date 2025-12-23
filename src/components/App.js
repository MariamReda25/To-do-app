import { useState } from "react";
import { TodoControls } from "./TodoControls";
import { TodoList } from "./TodoList";
import { AddForm } from "./AddForm";
import { Logo } from "./Logo";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [displayed, setDisplayed] = useState("all");
  const displayedTasks =
    displayed === "all"
      ? todos
      : displayed === "active"
      ? todos.filter((task) => task.completed === false)
      : todos.filter((task) => task.completed === true);

  function handleAddTask(newTask) {
    setTodos([...todos, newTask]);
  }

  function handleCompleteTask(id) {
    setTodos((todos) =>
      todos.map((task, i) => (i === id ? { ...task, completed: true } : task))
    );
  }

  function handleRemoveTask(id) {
    setTodos((todos) => todos.filter((_, i) => i !== id));
  }

  function handleFilterAll() {
    setDisplayed("all");
  }
  function handleFilterActive() {
    setDisplayed("active");
  }
  function handleFilterCompleted() {
    setDisplayed("completed");
  }

  function handleClearCompleted() {
    setTodos((todos) => todos.filter((task) => task.completed === false));
  }

  return (
    <div className="container">
      <Header>
        <Logo />
        <AddForm onAddTask={handleAddTask} todos={displayedTasks} />
      </Header>
      <Main>
        <TodoList
          todos={displayedTasks}
          onCompleteTask={handleCompleteTask}
          onRemoveTask={handleRemoveTask}
        />
        {todos.length !== 0 && (
          <TodoControls
            todos={todos}
            displayed={displayed}
            onSelectAll={handleFilterAll}
            onSelectActive={handleFilterActive}
            onSelectCompleted={handleFilterCompleted}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </Main>
    </div>
  );
}

function Header({ children }) {
  return <header className="header">{children}</header>;
}

function Main({ children }) {
  return <main className="main">{children}</main>;
}
