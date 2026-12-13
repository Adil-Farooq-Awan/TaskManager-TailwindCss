import useMyState from "../hooks/useMyState";

const Filter = ({
     setFilter, 
     setSearch, 
     isClicked, 
     setIsClicked
    }) => {
    const [fValue, setFValue] = useMyState(["all", "completed", "active"]);

    return (
        <ul className="flex-col text-lg font-semibold overflow-hdden">
            {fValue.map((value,index) => ( 
              <li 
                key={index}
                className="hover:bg-blue-200 hover:text-white w-auto border border-blue-300"
                onClick={()=>{setSearch(""); setFilter(value); ; setIsClicked(!isClicked) }}>{
                  value === "all" ? "All" :
                  value === "completed" ? "Completed" :
                  "Active"}</li>
            ))}
        </ul>
    );
}; export default Filter;