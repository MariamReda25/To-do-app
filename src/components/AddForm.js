import { useState } from "react";

export function AddForm({ onAddTask, todos }) {
  const [taskTitle, setTaskTitle] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!taskTitle) return;

    setTaskTitle("");
    if (
      todos
        .filter((task) => task.completed === false)
        .some((task) => task.title === taskTitle)
    )
      return;

    const newTask = { title: taskTitle, completed: false };
    onAddTask(newTask);
  }

  return (
    <form className="todo__form" onSubmit={(e) => handleSubmit(e)}>
      <input
        type="text"
        placeholder="Create a new Todo.."
        className="input-field"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
      />
    </form>
  );
}
