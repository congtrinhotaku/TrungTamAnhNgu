"use client";

import { useState } from "react";
import Sidebar from "../components/adminSidebar";

export default function AdminLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <html lang="vi" className={darkMode ? 'dark' : ''}>
      <body className={darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}>
        <div className="flex h-screen">
          <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main className={`flex-1 overflow-y-auto ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}