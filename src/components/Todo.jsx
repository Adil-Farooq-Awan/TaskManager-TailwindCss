
import { MAX_TASK_LENGTH } from "../constants";
import useMyRef from "../hooks/useMyRef";
import { Draggable } from "@hello-pangea/dnd";

const Todo = ({
  todo,
  index,
  delTodo,
  editingId,
  editText,
  setEditText,
  startEdit,
  saveEdit,
  cancelEdit,
  toggleTodo
}) => {

  const inputRef = useMyRef(null, editingId, todo.id);

  return (
    <Draggable
      draggableId={String(todo.id)}
      index={index}
      isDragDisabled={Boolean(editingId)}
    >
      {(provided, snapshot) => (
        <li
          ref={provided.innerRef}
          {...provided.draggableProps}
           className={`flex items-center gap-2 w-full min-w-0 p-2 rounded-xl mt-2 transition-colors duration-150 
            ${editingId === todo.id
              ? "bg-yellow-50 hover:bg-yellow-100"
              : snapshot.isDragging
              ? "bg-blue-100 shadow-lg opacity-90"
              : "bg-gray-100 hover:bg-slate-200"
            }`}
        >
          <span
            {...provided.dragHandleProps}
            className="shrink-0 cursor-grab active:cursor-grabbing px-2 text-gray-500"
            aria-label={`Drag task: ${todo.text}`}
            role="button"
            >
            ⠿
          </span>

          {editingId === todo.id ? (
            <input
              type="text"
              value={editText}
              ref={inputRef}
              maxLength={MAX_TASK_LENGTH}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit(todo.id);
                else if (e.key === "Escape") cancelEdit();
              }}
              className="min-w-0 flex-1 p-1 text-lg rounded border border-blue-500 outline-none"
              aria-label={`Editing task: ${todo.text}. Press Enter to save or Escape to cancel.`}
            />

          ) : (
            <label className="min-w-0 flex flex-1 items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="shrink-0 rounded-full"
                aria-label={`Mark ${todo.text} as ${todo.completed ? "incomplete" : "complete"}`}
              />
              <span
                className={`min-w-0 flex-1 p-1 text-lg break-words whitespace-normal
                ${todo.completed 
                  ? "text-gray-400 line-through" 
                  : "text-gray-800"}`}
              >
              {todo.text}
            </span>
            </label>
          )}

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={editingId === todo.id 
                ? () => saveEdit(todo.id) 
                : () => startEdit(todo)}
              className="shrink-0 rounded-lg bg-green-500 p-2 text-white
                hover:bg-green-600 hover:scale-105
                transition-all duration-150 cursor-pointer
                disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={editingId !== null && editingId !== todo.id}
              aria-label={editingId === todo.id ? `Save changes to ${todo.text}` : `Edit ${todo.text}`}
              >
                {editingId === todo.id ? "💾" : "✏️"}
              </button>

            <button
              type="button"
              onClick={() => delTodo(todo.id)}
              className="shrink-0 rounded-lg bg-red-500 p-2 text-white
                hover:bg-red-600 hover:scale-105
                transition-all duration-150 cursor-pointer
                disabled:opacity-40 disabled:cursor-not-allowed"
              disabled={editingId !== null}
              aria-label={`Delete ${todo.text}`}
            >
              🗑️
            </button>
          </div>
        </li>
      )}
    </Draggable>
  );
};

export default Todo;
