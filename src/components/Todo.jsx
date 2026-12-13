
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
           className={`flex justify-between w-sm p-1 rounded-xl mt-2 transition-all duration-200 
            ${snapshot.isDragging
            ? "bg-blue-100 shadow-lg scale-105 opacity-90"
            : "bg-gray-100"
            }`}
        >
          <span
            type="button"
            {...provided.dragHandleProps}
            className="cursor-grab active:cursor-grabbing px-2 text-gray-500"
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
            />
          ) : (
            <p
              className="p-1 text-lg semi-bold inline"
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.text}
            </p>
          )}

          <div>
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
