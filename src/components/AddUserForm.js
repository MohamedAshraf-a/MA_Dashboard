"use client";
import { useTheme } from "../hooks/useTheme";

export default function AddUserForm({ onAdd, onCancel }) {
  const { dark } = useTheme();

  const inputClass = `p-2 rounded-md border w-full font-medium transition
    focus:ring-2 focus:border-violet-500 outline-none
    ${dark
      ? "bg-gray-800 text-gray-200 border-gray-600 focus:ring-violet-500 placeholder-gray-400"
      : "bg-gray-50 text-gray-800 border-gray-300 focus:ring-sky-500 placeholder-gray-500"
    }`;

  const cancelBtnClass = `px-3 py-2 rounded-md text-sm font-medium transition
    border shadow-sm
    ${dark
      ? "bg-gray-700 hover:bg-gray-600 text-gray-200 border-gray-600"
      : "bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300"
    }`;

  const addBtnClass = `px-4 py-2 rounded-md text-sm font-semibold shadow-md transition
    ${dark
      ? "bg-violet-600 hover:bg-violet-500 text-white"
      : "bg-sky-600 hover:bg-sky-500 text-white"
    }`;

  return (
    <form onSubmit={onAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <input name="name" required placeholder="Full name" className={inputClass} />
      <input name="email" type="email" required placeholder="Email" className={inputClass} />
      <input name="phone" placeholder="Phone" className={inputClass} />
      <input name="website" placeholder="Website" className={inputClass} />
      <input name="company" placeholder="Company name" className={`${inputClass} sm:col-span-2`} />
      <input name="street" placeholder="Street" className={inputClass} />
      <input name="suite" placeholder="Suite" className={inputClass} />
      <input name="city" placeholder="City" className={inputClass} />
      <input name="zipcode" placeholder="Zipcode" className={inputClass} />

      <div className="sm:col-span-2 flex justify-end gap-2 mt-4">
        <button type="button" onClick={onCancel} className={cancelBtnClass}>
          Cancel
        </button>
        <button type="submit" className={addBtnClass}>
          Add
        </button>
      </div>
    </form>
  );
}
