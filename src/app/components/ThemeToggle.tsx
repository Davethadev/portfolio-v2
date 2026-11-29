"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    // Re-apply the saved or system theme after hydration. The inline script in the layout normally does this
    // before first paint, but if React has to recover from a hydration mismatch (for example when a host injects
    // extra nodes into <head>) the html attribute can be reset, so this makes sure it always ends up right.
    let t: "dark" | "light" | null = null;
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") t = saved;
    } catch {}
    if (!t) t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    setTheme(t);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink hover:bg-surface-2 transition-colors">
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
