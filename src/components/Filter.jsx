import useMyState from "../hooks/useMyState";

const Filter = ({
     setFilter, 
     setSearch, 
     isClicked, 
     setIsClicked
    }) => {
    const [fValue, setFValue] = useMyState(["all", "completed", "active"]);

    return (
        <ul className="absolute left-0 top-full mt-2
            w-40 rounded-xl border border-gray-200
            bg-slate-50 shadow-lg p-2 flex-col text-lg font-semibold">
            {fValue.map((value,index) => ( 
              <li
                type="button"
                key={index}
                className="hover:bg-blue-200 hover:text-white w-auto rounded-lg p-1 cursor-pointer"
                aria-label={`Filter tasks by ${value}`}
                onClick={()=>{setSearch(""); setFilter(value); ; setIsClicked(!isClicked) }}>{
                  value === "all" ? "All" :
                  value === "completed" ? "Completed" :
                  "Active"}
              </li>
            ))}
        </ul>
    );
}; export default Filter;