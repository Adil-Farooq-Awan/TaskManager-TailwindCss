import useMyState from "../hooks/useMyState";
import useAutoFocus from "../hooks/useAutoFocus";
import Filter from "./Filter";

const TodoForm = ({
   addTodo, 
   setFilter, 
   search, 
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
    setSearch(""); // Clear search when adding a new todo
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
        type="heading"
        className="rounded bg-blue-500 text-white text-lg font-semibold text-center p-4"
        aria-label="Todo List Header"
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
        ref={inputRef}
        placeholder="Add a new todo..."
        className="min-w-0 flex-1 focus:outline-blue-500 rounded-xl border border-blue-500 p-2 "

      />
      <button 
        className="disabled:bg-gray-300 disabled:text-gray-400 disabled:hover:bg-gray-400 
        disabled:hover:text-gray-200
        hover:bg-blue-200 hover:text-white rounded-xl p-2 rounded border border-blue-500"
        disabled={!text}
      >
        Add Todo
      </button>  
    </form>

    {/** Section 02  */}
    <div className="relative justify-self-start sm:justify-self-center">
      <div 
        className="flex justify-between items-start gap-3 hover:bg-blue-200 hover:text-white rounded-xl p-2 
        rounded border border-blue-500"
        onClick={()=>setIsClicked(!isClicked)} >
        <span>三 Filter         ▼</span>
      </div>
      {isClicked && <Filter 
        setFilter={setFilter} setSearch={setSearch} isClicked={isClicked} setIsClicked={setIsClicked} />
      }
    </div>  
  
    {/** Section 03  */}
    <div className="flex w-full min-w-0 gap-2 sm:justify-self-end sm:max-w-[320px]">
      <div className="flex min-w-0 flex-1 items-center rounded-xl border border-blue-500 p-2">
        <label className="mr-2">🔍</label>
        <input
          type="text"
          role="text-box"
          placeholder="Search..."
          value={sText}
          onChange={(e)=>setSText(e.target.value)} 
          className="outline-none font-semibold text-gray-900 rounded"
        />
      </div>
      <button 
        className="hover:bg-blue-200 hover:text-white rounded-xl p-2 rounded border border-blue-500 
        text-lg font-semibold"
        onClick={handleSearchChange}>Search
      </button>
      </div>
    </div>
  </> );
}; export default TodoForm;