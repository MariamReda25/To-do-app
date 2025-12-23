import sprit from "../assests/sprit.svg";

export function TodoItem({ todoItem, id, onCompleteTask, onRemoveTask }) {
  return (
    <li className="todo__item">
      {todoItem.completed ? (
        <button className="todo__btn completed-btn">
          <svg className="todo__icon">
            <use href={`${sprit}#icon-checkmark-outline`}></use>
          </svg>
        </button>
      ) : (
        <button
          className="todo__btn"
          onClick={() => onCompleteTask(id)}
        ></button>
      )}

      <p
        className={`todo__title ${todoItem.completed ? "completed-title" : ""}`}
      >
        {todoItem.title}
      </p>

      <button className="todo__remove-btn" onClick={() => onRemoveTask(id)}>
        <svg className="todo__icon">
          <use href={`${sprit}#icon-cross`}></use>
        </svg>
      </button>
    </li>
  );
}
