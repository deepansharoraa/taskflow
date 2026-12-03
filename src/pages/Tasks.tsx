import { useSelector, useDispatch } from "react-redux";
import { useState, useContext } from "react";
import { type AppDispatch, type RootState } from "../redux/store";
import { addTask, deleteTask, toggleTask } from "../redux/taskSlice";
import { ThemeContext } from "../context/ThemeContext";


export default function Tasks(){
    const {theme} = useContext(ThemeContext);

    const dispatch = useDispatch<AppDispatch>();
    

    const tasks = useSelector((state: RootState) => state.tasks.tasks);

    const [title, setTitle] = useState("");

    function handleKeyDown(e : React.KeyboardEvent<HTMLInputElement>){
        if(e.key === "Enter"){
            if(!title.trim())  return;
            dispatch(addTask({
                id: Date.now(),
                title,
                completed : false
            }));
            setTitle("");
        }
    }



    return(
            <div className={`max-w-3xl mx-auto p-6  `}>
                <h1 className="text-3xl font-bold mb-6 ml-75 ">My Tasks</h1>
                {tasks.map((task) => (
                    <div className={`${theme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"} rounded-2xl p-4 mb-5 shadow-lg transition-colors duration-500 ease-in-out`} key={task.id}>
                        <h2 className="font-semibold">
                            {task.title} is <span className="underline">{task.completed ? "Completed" : "Pending"}</span>
                        </h2>

                        <div>
                            
                            <button className={`${theme === "light" ? "border-black bg-red-500" : "border-white bg-red-800"} border rounded-2xl p-2 mt-5 mr-5  text-white transition-colors duration-500 ease-in-out cursor-pointer`}onClick={() => {
                                dispatch(deleteTask(task.id))
                            }}>
                                Delete
                            </button>

                            <button className={`${theme === "light" ? "bg-green-400  border-black" : "bg-green-800 border-white"} border rounded-2xl p-2 mt-5 mr-5 text-white transition-colors duration-500 ease-in-out cursor-pointer`} onClick={() => {
                                dispatch(toggleTask(task.id))
                            }}>
                                {task.completed ? "Mark Pending" : "Mark Completed"}
                            </button>
                            <div className="mt-4 flex justify-end">
                                <span className={`transition-colors duration-500 ease-in-out px-3 py-1 rounded-full border border-black text-sm font-semibold  ${task.completed ? "bg-green-500 text-white" : "bg-yellow-400 text-white"}`}>
                                    {task.completed ? "Completed" : "Pending"}
                                </span>
                            </div>

                            


                        </div>
                    </div>
                ))}
            <div className="flex items-center justify-between">
            <input className={`${theme === "light" ? "bg-white text-black border-black" : "bg-slate-800 text-white border-slate-600"} px-4 py-2 border rounded-3xl transition-colors duration-500 ease-in-out w-100`} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter the title of your Task: " onKeyDown={handleKeyDown}/>
            <button className={`border rounded-4xl px-4 py-2 ml-2 ${theme === "light" ? "bg-white text-black" : "bg-slate-800 text-white"} transition-colors duration-500 ease-in-out cursor-pointer`} onClick={() => {
                if(!title.trim()) return;
                dispatch(addTask({
                    id: Date.now(),
                    title,
                    completed : false
                }))
                setTitle("")
            }}>Add a new task</button>
            </div>

        </div>
    )
}