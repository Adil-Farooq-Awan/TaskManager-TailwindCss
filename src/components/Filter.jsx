const Filter = ({setFilter, setSearch}) => {
    return (
        <ul className="flex-col text-lg font-semibold">
            <li className="hover:bg-blue-200 hover:text-white w-auto border border-blue-300"
                onClick={()=>{setSearch(""); setFilter("all"); }}>All</li>
            <li className="hover:bg-blue-200 hover:text-white w-auto border border-blue-300"
                onClick={()=>{setSearch(""); setFilter("completed"); }}>Complete</li>
            <li className="hover:bg-blue-200 hover:text-white w-auto border border-blue-300"
                onClick={()=>{setSearch(""); setFilter("active");}}>Active</li>
        </ul>
    );
}; export default Filter;