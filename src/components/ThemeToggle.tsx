import { Moon, Sun } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useEffect } from "react";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useUserStore();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="h-10 w-10 grid place-items-center rounded-full bg-secondary hover:bg-accent transition-smooth"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4 text-foreground" />
      ) : (
        <Sun className="h-4 w-4 text-foreground" />
      )}
    </button>
  );
};
