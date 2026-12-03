import { Link } from "react-router";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useNavigate } from "react-router";

export default function Navbar(){
    const {theme, toggleTheme} = useContext(ThemeContext);
    const navigate = useNavigate();
    return(
        <div className={`flex items-center justify-between px-6 py-4 transition-colors duration-500 ease-in-out ${theme === "light" ? "bg-blue-900" : "bg-black"}`}>
        <div className="flex items-center gap-3">
            <img
                className="h-20 w-20 object-contain cursor-pointer"
                src="/taskmanagerIcon.webp"
                alt="TaskFlow logo"
                onClick={() => navigate("/")}
            />
            <h1 className="text-3xl font-bold text-white cursor-pointer" onClick={() => navigate("/")}>TaskFlow</h1>
        </div>
        
        <div className="flex justify-between items-center gap-2">
        <Link className={`border rounded-4xl px-5 py-2  flex items-center gap-6 font-semibold ${theme === "light" ? "bg-blue-300 text-blue-950 border-blue-900" : "bg-slate-800 text-white"}`} to="/">Home</Link>
        <Link className={`border rounded-4xl px-5 py-2  flex items-center gap-6 font-semibold ${theme === "light" ? "bg-blue-300 text-blue-950 border-blue-900" : "bg-slate-800 text-white"}`} to="/tasks">Tasks</Link>
        <Link className={`border rounded-4xl px-5 py-2  flex items-center gap-6 font-semibold ${theme === "light" ? "bg-blue-300 text-blue-950 border-blue-900" : "bg-slate-800 text-white"}`} to="/statistics">Statistics</Link>
        </div>

        <div className={`${theme === "light" ? "bg-stone-200" : "bg-slate-800"} rounded-2xl p-2`}>
        <button className={`border rounded-2xl p-3 ml-2 mb-2 mt-2 px-8 cursor-pointer ${theme === "light" ? "bg-stone-400" : "bg-stone-700"}`} onClick={toggleTheme}>
            Toggle Theme
        </button>
        <p className="border rounded-2xl p-2 m-2">Current Theme : {theme}</p>
        </div>
        </div>
    )
}