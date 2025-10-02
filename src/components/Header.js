"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";
import { FiPlus, FiRefreshCcw, FiMenu, FiX, FiGithub } from "react-icons/fi";

export default function Header() {
  const { dark } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleRefresh = () => window.location.reload(); // Reload الصفحة بالكامل

  return (
    <header className={`w-full py-4 px-6 flex justify-between items-center shadow-md transition-colors duration-500 ${dark ? "bg-[#1e293b] text-gray-200" : "bg-gradient-to-r from-sky-50 to-white text-gray-800 shadow-lg"}`}>
      
      {/* العنوان */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex items-center gap-3"
      >
        <span className="text-3xl animate-pulse">⚡</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">MA Dashboard</h1>
      </motion.div>

      {/* أزرار للشاشات الكبيرة */}
      <div className="hidden md:flex items-center gap-4">
      

        <motion.button
          onClick={handleRefresh}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-4 py-2 rounded-lg shadow-md font-medium transition ${dark ? "bg-gray-600 hover:bg-gray-500 text-white" : "bg-gray-200 hover:bg-gray-300 text-gray-800"}`}
        >
          <FiRefreshCcw className="inline mr-1" /> Refresh
        </motion.button>

        <ThemeToggle />

        <motion.a
          href="https://github.com/MohamedAshraf-a"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex items-center gap-1 text-sm font-medium underline hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
        >
          <FiGithub /> GitHub
        </motion.a>
      </div>

      {/* قائمة dropdown للشاشات الصغيرة */}
      <div className="md:hidden relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`p-2 rounded-md transition-colors ${dark ? "bg-gray-700 text-gray-200 hover:bg-gray-600" : "bg-gray-200 text-gray-800 hover:bg-gray-300"}`}
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={`absolute right-0 mt-2 w-44 rounded-md shadow-xl z-50 ${dark ? "bg-[#1e293b] text-gray-200" : "bg-white text-gray-800"}`}
            >
             
              <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2 w-full text-left rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <FiRefreshCcw /> Refresh
              </button>
              <div className="px-4 py-2">
                <ThemeToggle />
              </div>
              <a href="https://github.com/MohamedAshraf-a" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <FiGithub /> GitHub
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
