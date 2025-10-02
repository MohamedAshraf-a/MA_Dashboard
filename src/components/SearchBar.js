"use client";
import { useTheme } from "../hooks/useTheme";

export default function SearchBar({ query, setQuery }) {
  const { dark } = useTheme();

  const inputClass = dark
    ? "w-full p-2 rounded-md border bg-gray-800 text-gray-200 focus:ring-2 focus:ring-sky-500 outline-none transition"
    : "w-full p-2 rounded-md border bg-gray-50 text-gray-800 focus:ring-2 focus:ring-sky-500 outline-none transition";

  const buttonClass = dark
    ? "px-3 py-2 rounded-md border text-sm bg-gray-700 hover:bg-gray-600 text-gray-200"
    : "px-3 py-2 rounded-md border text-sm bg-gray-100 hover:bg-gray-200 text-gray-700";

  return (
    <div className="flex items-center gap-2 w-full">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or email..."
        className={inputClass}
      />
      <button onClick={() => setQuery("")} className={buttonClass}>
        Clear
      </button>
    </div>
  );
}
