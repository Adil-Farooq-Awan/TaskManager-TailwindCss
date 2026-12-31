import useMyState from "../hooks/useMyState";
import useAutoFocus from "../hooks/useAutoFocus";
import Filter from "./Filter";
import { MAX_TASK_LENGTH } from "../constants";

const TodoForm = ({
   addTodo, 
   setFilter,  
   setSearch
  }) => {
  const [text, setText] = useMyState("");
  const [sText, setSText] = useMyState("");
  const inputRef = useAutoFocus(null);
  const [isClicked, setIsClicked] = useMyState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // Prevent adding empty todos
    addTodo(text); 
    setSText(""); 
    setSearch(""); 
    setText(""); 
  };

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSearchChange = () => {
    
    if (!sText.trim()) return; // Prevent searching empty text
    setSearch(sText);
    setSText("");

  };
  
  return(
    <>
      <h1 
        className="rounded bg-blue-500 text-white text-lg font-semibold text-center p-4"
      >Todo List</h1>   
    <div className="grid grid-cols-1 gap-3 mt-3
      sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
      sm:items-start text-lg text-gray-500 font-semibold">
    {/** Section 01  */}
      <form 
        onSubmit={handleSubmit}
        className="flex w-full gap-2"
      >
      <input
        type="text"
        value={text}
        onChange={handleChange}
        maxLength={MAX_TASK_LENGTH}
        ref={inputRef}
        placeholder="Add a new task..."
        className="min-w-0 flex-1 focus:outline-blue-500 rounded-xl border border-blue-500 p-2 "
      />

      <button 
        type="submit"
        className="disabled:bg-gray-300 disabled:text-gray-400 disabled:hover:bg-gray-400 
        disabled:hover:text-gray-200
        hover:bg-blue-200 hover:text-white rounded-xl p-2 border border-blue-500"
        disabled={!text.trim()}
      >
        Add Todo
      </button>   
    </form>

    {/** Section 02  */}
    <div className="relative justify-self-start sm:justify-self-center">
      <button 
        type="button"
        aria-expanded={isClicked}
        aria-controls="filter-menu"
        className="flex justify-between items-start gap-3 hover:bg-blue-200 hover:text-white rounded-xl p-2 
        border border-blue-500"
        onClick={()=>setIsClicked(prev => !prev)} >
        <span>三</span> <span>Filter</span> <span>▼</span>
      </button>
      {isClicked && <Filter 
        setFilter={setFilter}
        setSText={setSText} 
        setSearch={setSearch} 
        setIsClicked={setIsClicked} />
      }
    </div>  
  
    {/** Section 03  */}
    <div className="flex w-full min-w-0 gap-2 sm:justify-self-end sm:max-w-[320px]">
      <div className="flex min-w-0 gap-3 flex-1 items-center rounded-xl border border-blue-500 p-2 ">
        <label htmlFor="todo-search" className="mr-2">🔍</label>
        <input
          type="text"
          id="todo-search"
          placeholder="Search..."
          maxLength={MAX_TASK_LENGTH}
          value={sText}
          onChange={(e)=>setSText(e.target.value)} 
          className="min-w-0 flex flex-1 outline-none"
          aria-label="Search tasks"
        />
      </div>
      <button 
        type="button"
        aria-label="Search tasks"
        disabled={!sText.trim()}
        className="hover:bg-blue-200 hover:text-white rounded-xl p-2 border border-blue-500 
        text-lg font-semibold disabled:hover:bg-gray-400 disabled:hover:text-gray-200 disabled:bg-gray-300 
        disabled:text-gray-400"
        onClick={handleSearchChange}>Search
      </button>
      </div>
    </div>
  </> );
}; export default TodoForm;