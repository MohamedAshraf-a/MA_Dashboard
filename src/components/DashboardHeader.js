// components/DashboardHeader.js
import { motion } from "framer-motion";

export default function DashboardHeader({ onAdd, dark }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">User Dashboard</h1>
        <p className="text-sm opacity-70">Next.js • Tailwind • Framer Motion • JSONPlaceholder</p>
      </div>
      <div className="flex items-center gap-2">
        <motion.button
          onClick={onAdd}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-lg shadow font-medium transition ${dark ? "bg-violet-600 hover:bg-violet-500 text-white" : "bg-sky-600 hover:bg-sky-500 text-white"}`}
        >
          + Add User
        </motion.button>
      </div>
    </div>
  );
}
