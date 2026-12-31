const Filter = ({
     setFilter, 
     setSearch,  
     setIsClicked
    }) => {
    const filterOptions = ["all", "completed", "active"];

    return (
        <ul
          id="filter-menu" 
          className="absolute left-0 top-full mt-2
            w-40 z-50 rounded-xl border border-blue-500
            bg-slate-50 shadow-lg p-2 flex flex-col text-lg font-semibold">
            {filterOptions.map((value) => ( 
              <li
                key={value}
              >
                <button
                type="button"
                className="w-full text-left hover:bg-blue-200 hover:text-white rounded-lg
                 p-1 cursor-pointer"
                aria-label={`Filter tasks by ${value}`}
                onClick={()=>{setSearch(""); setFilter(value); setIsClicked(false) }}>{
                  value === "all" ? "All" :
                  value === "completed" ? "Completed" :
                  "Active"}
                </button>
              </li>
            ))}
        </ul>
    );
}; export default Filter;