import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import { useSelector } from "react-redux";
import { type RootState } from "../redux/store";
import { useNavigate } from "react-router";
export default function Home(){
    const {theme} = useContext(ThemeContext);
    const tasks = useSelector((state : RootState) => state.tasks.tasks);
    const navigate = useNavigate();
    return(
        <div className={`min-h-[calc(100vh-200px)] flex flex-col items-center ${theme === "light" ? "bg-white" : "bg-slate-950 text-white"}`}>
            <h2 className="text-3xl font-bold mt-20">
                Welcome to TaskFlow!
            </h2>
            <p className={`mt-20 border rounded-4xl p-5 shadow-2xl text-2xl max-w-200 text-center ${theme === "light" ? "bg-white" : "bg-slate-900"}`}>
                TaskFlow is a task management application.
                <br/>
                TaskFlow can be used to keep track of your daily tasks so that you dont have to worry about remembering your day-to-day activities.
                <br/>
                You can use TaskFlow as your daily companion and delegate your schedule tracking to this application.
            </p>
            {
                tasks.length === 0 && (
                    <button onClick={() => navigate("/tasks")} className={`cursor-pointer mt-8 px-6 py-2 rounded-3xl border font-semibold transition-colors duration-300 shadow-lg ${theme === "light" ? "bg-white border-black text-black" : "bg-black text-white"}`}>
                        Get Started
                    </button>
                )
            }
            {
                tasks.length !== 0 && (
                    <button onClick={() => navigate("/tasks")} className={`cursor-pointer mt-8 px-6 py-2 rounded-3xl border font-semibold transition-colors duration-300 shadow-lg ${theme === "light" ? "bg-white border-black text-black" : "bg-black text-white"}`}>
                        Take me to my Tasks
                    </button>
                )
            }
        </div>
    )
}