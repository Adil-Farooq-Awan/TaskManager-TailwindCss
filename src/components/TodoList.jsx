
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
  handleDragEnd
}) => {

  return (
    <>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="todoList">
          {(provided) => (
            <ul
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex flex-col items-start mt-1 w-sm bg-gray-200 rounded"
            >
              {todo.length > 0 ? (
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
              ) : (
                <p className="text-lg text-gray-500 font-semibold mt-2">
                  No todos yet. Add one 👆
                </p>
              )}

              {provided.placeholder}

              {todo.length === 1 && (
                <p className="text-lg text-gray-500 font-semibold mt-2">
                  You have {todo.length} Todo
                </p>
              )}

              {todo.length > 1 && (
                <p className="text-lg text-gray-500 font-semibold mt-2">
                  You have {todo.length} Todos... Keep it up
                </p>
              )}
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
