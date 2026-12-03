
import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

type ContextType = {
    theme: "light" | "dark";
    toggleTheme: () => void;
};

const defaultContextValue: ContextType = {
    theme: "light",
    toggleTheme: () => {}
};

const ThemeContext = createContext<ContextType>(defaultContextValue);

function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<"light" | "dark">(() => {
        const savedTheme = sessionStorage.getItem("theme");
        if(savedTheme === "dark"){
            return "dark";
        }
        else{
            return "light";
        }
    });

    useEffect(() => {
        sessionStorage.setItem("theme", theme);
    }, [theme]);


    function toggleTheme() {
        if (theme === "light") {
            setTheme("dark");
        } else {
            setTheme("light");
        }
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export { ThemeContext, ThemeProvider };
