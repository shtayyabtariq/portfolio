import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("tt-theme", next);
    setTheme(next);
  }

  const dark = theme === "dark";

  return (
    <button type="button" onClick={toggle} aria-pressed={dark} className="icon-btn" aria-label={dark ? "Switch to light" : "Switch to dark"}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
