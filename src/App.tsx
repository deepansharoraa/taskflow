import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Statistics from "./pages/Statistics";
import Navbar from "./components/Navbar";
import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
export default function App(){
  const {theme} = useContext(ThemeContext);
  return(
    <BrowserRouter>
      <div className={`min-h-screen transition-colors duration-500 ease-in-out ${theme === "light" ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-white"}`}>
        <Navbar/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/tasks" element={<Tasks/>}/>
            <Route path="/statistics" element={<Statistics/>}/>
          </Routes>
        </div>
    </BrowserRouter>
  )
}