import { useEffect, useState } from "react";

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(() => document.documentElement.classList.contains("dark"));
    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
        try { localStorage.setItem("theme", isDarkMode ? "dark" : "light"); } catch { /* Storage is optional. */ }
    }, [isDarkMode]);
    return (
        <button type="button" aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setIsDarkMode(current => !current)} className="p-3 cursor-pointer focus-visible:outline-2">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" />
                <path d="M8 2a6 6 0 0 1 0 12Z" fill="currentColor" />
            </svg>
        </button>
    );
};
