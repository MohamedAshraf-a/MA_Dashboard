"use client";
import { createContext, useState, useEffect, useContext } from "react";

// أنشئ السياق
const ThemeContext = createContext();

// ThemeProvider لتغليف التطبيق
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("dark");
    if (saved) setDark(saved === "true");
  }, []);

  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("dark", dark);
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    </ThemeContext.Provider>
  );
}

// استيراد hook لاستخدام الـ ThemeContext مباشرة
export const useTheme = () => useContext(ThemeContext);

// تصدير ThemeContext لو أحببت استخدامه بشكل مباشر (اختياري)
export { ThemeContext };
