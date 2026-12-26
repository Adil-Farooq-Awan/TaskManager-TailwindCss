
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
           className={`flex items-center gap-2 w-sm p-2 rounded-xl mt-2 transition-colors duration-150 
            ${snapshot.isDragging
              ? "bg-blue-100 shadow-lg opacity-90"
              : "bg-gray-100 hover:bg-slate-200"
            }
            ${editingId === todo.id
              && "bg-yellow-50 hover:bg-yellow-100 cursor-pointer" 
            }`}
        >
          <span
            {...provided.dragHandleProps}
            className="shrink-0 cursor-grab active:cursor-grabbing px-2 text-gray-500"
            aria-label={`Drag task: ${todo.text}`}
            >
            ⠿
          </span>

          {editingId === todo.id ? (
            <input
              value={editText}
              ref={inputRef}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit(todo.id);
                else if (e.key === "Escape") cancelEdit();
              }}
              className="min-w-0 flex-1 p-1 text-lg break-words rounded border border-blue-500 outline-none"
            />
          ) : (
            <div className="min-w-0 flex-1 flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="shrink-0 rounded-full cursor-pointer"
              />
              <p
                className={`min-w-0 flex-1 p-1 text-lg break-words cursor-pointer
                ${todo.completed ? "text-gray-400 line-through" : "text-gray-800"}`}
                onClick={() => toggleTodo(todo.id)}
              >
              {todo.text}
            </p>
            </div>
          )}

          <div className="flex shrink-0 items-center">
            {editingId === todo.id ? (
              <button
                onClick={() => saveEdit(todo.id)}
                className="bg-green-500 text-white rounded-xl p-1 ml-0.5 cursor-pointer"
              >
                🔖
              </button>
            ) : (
              <button
                onClick={() => startEdit(todo)}
                className="bg-green-500 text-white rounded-xl p-1 ml-0.5 cursor-pointer"
              >
                ✏️
              </button>
            )}

            <button
              onClick={() => delTodo(todo.id)}
              className="disabled:bg-red-300 bg-red-500 text-white rounded-xl p-1 ml-0.5 cursor-pointer"
              disabled={editingId}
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
