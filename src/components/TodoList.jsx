
import Todo from './Todo';
import { DragDropContext, Droppable } from "@hello-pangea/dnd";

const TodoList = ({
  todo,
  delTodo,
  message,
  editingId,
  setEditingId,
  editText,
  setEditText,
  startEdit,
  saveEdit,
  cancelEdit,
  toggleTodo,
  handleDragEnd,
  filter,
  search,
  allTodoCount,
}) => {

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="todoList">
          {(provided, snapshot) => (
            <ul
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`w-full max-w-2xl min-w-0 rounded-xl p-2 transition-colors duration-200 ${
              snapshot.isDraggingOver
              ? "bg-blue-50 border-2 border-blue-300"
              : "bg-transparent border-2 border-transparent"
              }`}
            >
              {todo.length > 0 && (
                todo.map((item, index) => (
                  <Todo
                    key={item.id}
                    todo={item}
                    index={index}
                    delTodo={delTodo}
                    editingId={editingId}
                    setEditingId={setEditingId}
                    editText={editText}
                    setEditText={setEditText}
                    startEdit={startEdit}
                    saveEdit={saveEdit}
                    cancelEdit={cancelEdit}
                    toggleTodo={toggleTodo}
                  />
                ))
              )}

              {provided.placeholder}
              
              { todo.length === 0 && (
                <li className="list-nonetext-lg text-gray-500 font-semibold mt-2">
                  {allTodoCount === 0
                    ? "No todos yet. Add your first task! 👆"
                    : search.trim()
                    ? "No tasks match your search. Try another 🔍 keyword!"
                    : filter === "active"
                    ? "No pending tasks. Well done! 🎉"
                    : filter === "completed"
                    ? "No completed tasks yet. Keep going! 💪"
                    : "No tasks found."
                  }
                </li>) 
              }
            </ul>
          )}
        </Droppable>
      </DragDropContext>

      <p className="text-lg text-gray-500 font-semibold mt-2">
        {message}
      </p>
    </>
  );
};

export default TodoList;
