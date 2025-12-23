export function TodoControls({
  todos,
  displayed,
  onSelectActive,
  onSelectAll,
  onSelectCompleted,
  onClearCompleted,
}) {
  const numActiveTasks = todos.filter(
    (task) => task.completed === false
  ).length;

  return (
    <div className="todo__controls">
      <span className="todo__summary">{numActiveTasks} items left</span>
      <div className="todo___filters">
        <button
          className={`todo__filter-btn ${
            displayed === "all" ? "selected" : ""
          }`}
          onClick={onSelectAll}
        >
          All
        </button>
        <button
          className={`todo__filter-btn ${
            displayed === "active" ? "selected" : ""
          }`}
          onClick={onSelectActive}
        >
          Active
        </button>
        <button
          className={`todo__filter-btn ${
            displayed === "completed" ? "selected" : ""
          }`}
          onClick={onSelectCompleted}
        >
          Completed
        </button>
      </div>
      <button
        className="todo__filter-btn todo__filter-btn--clear"
        onClick={onClearCompleted}
      >
        Clear Completed
      </button>
    </div>
  );
}
