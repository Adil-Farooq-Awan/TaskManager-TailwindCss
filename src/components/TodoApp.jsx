import useLocalStorage from "../hooks/useLocalStorage";
import useMyState from "../hooks/useMyState";

import TodoForm from './TodoForm';
import TodoList from './TodoList';

const TodoApp = () => {
  const [todo, setTodo] = useLocalStorage("todo",[]);

  //edit related states
  const [editingId, setEditingId] = useMyState(null);
  const [editText, setEditText] = useMyState("");

  //filter state
  const [filter, setFilter] = useMyState("all");
  const [search, setSearch] = useMyState("");

  let message = "";

  //service functions
  function addTodo(text) {
    setTodo(prev => [...prev, {id: Date.now(), text, completed:0}])
  }

  function delTodo(id) {
    setTodo((prev) => (prev.filter((item) => item.id !== id)));
  }

  //edit functions

  function startEdit(todo){
    setEditingId(todo.id);
    setEditText(todo.text);
  }

  function saveEdit(id){
    setTodo(
      todo.map ( item =>
        item.id === id ? {...item, text:editText} : item 
      )
    )
    setEditingId(null);
    setEditText("");
  }

  const cancelEdit = () => {
  setEditingId(null);
  setEditText("")
  };

  // toggleTdod   
  function toggleTodo(id) {
  setTodo(
    todo.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
  }

  //Filter & Search
  const filteredTodo = todo.filter((task) => {
    const matchesFilter =     
    filter === "all" ||
    (filter === "completed" && task.completed) ||
    (filter === "active" && !task.completed);

      const matchesSearch =
    task.text
    .toLowerCase()
    .includes(search.trim().toLowerCase());

    return matchesFilter && matchesSearch;

  });

  //drag-n-drop
  
  function handleDragEnd({ source, destination }) {
  // 1. If dropped outside the list, do nothing
    if (!destination) return;

  // 2. If dropped in the same position, do nothing
    if (source.index === destination.index) return;

  // 3. Copy the currently visible tasks
    const reorderedVisible = [...filteredTodo];

  // 4. Move the dragged task inside the visible list
    const [movedTask] = reorderedVisible.splice(source.index, 1);

    reorderedVisible.splice(destination.index, 0, movedTask);

  // 5. Remember which tasks are currently visible
    const visibleIds = new Set(filteredTodo.map(task => task.id));

  // 6. Replace only visible task positions in the original list
    let visibleIndex = 0;

    const updatedTodo = todo.map(task => {
      if (visibleIds.has(task.id)) {
        return reorderedVisible[visibleIndex++];
      }

    // Hidden tasks stay in their original positions
      return task;
  });

  // 7. Save the updated original list
    setTodo(() => updatedTodo);
  }


  //set message
  const activeTodo = todo.filter(item => !item.completed).length;
  if (filter === "all") {
    
    todo.length === activeTodo ? (
    message = `${todo.length} Total Tasks | All Pending | ${todo.length - activeTodo} Completed`) : (
    message = `${todo.length} Total Tasks | ${activeTodo} Pending | ${todo.length - activeTodo} Completed` )

  } else if (filter === "completed" && todo.length - activeTodo !== 0) {

    message = `${todo.length - activeTodo} Tasks Completed`;

  } else if (filter === "active" && activeTodo !== 0) {

    message = `${activeTodo} Tasks Pending`;

  }  

  return (
    <div className="p-2">
       <TodoForm addTodo={addTodo} setFilter={setFilter} search={search} setSearch={setSearch} />
       <TodoList todo={filteredTodo} delTodo={delTodo} message={message} 
        editingId={editingId} setEditingId={setEditingId} 
        editText={editText} setEditText={setEditText}
        startEdit={startEdit} saveEdit={saveEdit} cancelEdit={cancelEdit} toggleTodo={toggleTodo}
        handleDragEnd={handleDragEnd} 
       />
    </div>
  );
};

export default TodoApp;