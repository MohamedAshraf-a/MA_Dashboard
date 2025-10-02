"use client";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const themeContext = useTheme();
  if (!themeContext) return null;
  const { dark, toggle } = themeContext;

  return (
    <button
      onClick={toggle}
      className="px-3 py-1 rounded-md border transition 
                 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200
                 hover:bg-gray-300 dark:hover:bg-gray-600"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
