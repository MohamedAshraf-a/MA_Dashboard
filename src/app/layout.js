"use client"; // مهم إذا أردنا استخدام hooks داخل أي Component child مثل ThemeToggle

import "./globals.css"; // ملفات CSS العالمية
import { ThemeProvider } from "../context/ThemeContext";
import Header from "@/components/Header";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
        <ThemeProvider>
          <Header 
          />

          <main className="flex flex-col min-h-screen max-w-5xl mx-auto p-4  h-3.5">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
