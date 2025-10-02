"use client";
import { useTheme } from "../hooks/useTheme";

export default function Pagination({ page, totalPages, setPage }) {
  const { dark } = useTheme();

  const btnClass = (disabled) =>
    `px-3 py-1 rounded-md border font-medium transition ${
      disabled
        ? dark
          ? "bg-gray-700 text-gray-400 cursor-not-allowed"
          : "bg-gray-200 text-gray-400 cursor-not-allowed"
        : dark
        ? "bg-violet-600 hover:bg-violet-500 text-white"
        : "bg-sky-600 hover:bg-sky-500 text-white"
    }`;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className={btnClass(page === 1)}
        disabled={page === 1}
      >
        Prev
      </button>

      <div
        className={`px-3 py-1 rounded-md border ${
          dark ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-800"
        }`}
      >
        Page {page} / {totalPages}
      </div>

      <button
        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        className={btnClass(page === totalPages)}
        disabled={page === totalPages}
      >
        Next
      </button>
    </div>
  );
}
