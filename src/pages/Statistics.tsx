import { useSelector } from "react-redux"
import type { RootState } from "../redux/store"
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Statistics(){
    const tasks = useSelector((state : RootState) => state.tasks.tasks);
    const totalTasks = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = tasks.filter((task) => !task.completed).length;
    const {theme} = useContext(ThemeContext);
    return(
        <div className={`max-w-5xl mx-auto px-6 py-12 ${theme === "light" ? "bg-white text-slate-900" : "bg-slate-1000 text-white"}`}>
        <h1 className="text-3xl font-bold text-center mb-10">Welcome to the Statistics Page</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        <div className={`${theme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"} p-6 rounded-xl shadow-md`}>
            <h2 className="font-semibold">Total Tasks</h2>
            <p>{totalTasks}</p>
        </div>
        <div className={`${theme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"} p-6 rounded-xl shadow-md`}>
            <h2 className="font-semibold">Completed Tasks</h2>
            <p>{completed}</p>
        </div>
        <div className={`${theme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"} p-6 rounded-xl shadow-md`}>
            <h2 className="font-semibold">Pending Tasks</h2>
            <p>{pending}</p>
        </div>
        {pending === 0 && totalTasks > 0 && (
            <div className={`${theme === "light" ? "bg-white text-slate-900" : "bg-slate-900 text-white"} p-6 rounded-xl shadow-lg border border-black md:col-span-3    justify-self-center text-center font-bold`}>
                <p>You have completed all of your tasks !</p>
            </div>
        )}
        </div>
        </div>
    )
}