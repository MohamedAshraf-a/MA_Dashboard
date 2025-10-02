"use client";
export default function ErrorMessage({ message }) {
  return (
    <div className="bg-red-100 dark:bg-red-800/40 text-red-700 dark:text-red-200 p-3 rounded-md mb-4">
      Error: {message}
    </div>
  );
}
