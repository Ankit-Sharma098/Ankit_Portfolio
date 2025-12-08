import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "dark" | "neon";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  raveMode: boolean;
  toggleRaveMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [raveMode, setRaveMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as Theme | null;
    if (storedTheme) setTheme(storedTheme);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "r") {
        setRaveMode((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("dark", "neon-high-contrast");

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.add("neon-high-contrast"); // Using our custom class for 'neon' theme
    }
    
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "neon" : "dark"));
  };

  const toggleRaveMode = () => {
    setRaveMode((prev) => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, raveMode, toggleRaveMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
