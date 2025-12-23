import { TodoItem } from "./TodoItem";

export function TodoList({ todos, onCompleteTask, onRemoveTask }) {
  return (
    <ul className="todo__list">
      {todos.map((todo, i) => (
        <TodoItem
          todoItem={todo}
          key={i}
          id={i}
          onCompleteTask={onCompleteTask}
          onRemoveTask={onRemoveTask}
        />
      ))}
    </ul>
  );
}
