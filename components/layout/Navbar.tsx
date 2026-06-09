"use client";
import { useState, useEffect } from "react";
import { Menu, Sun, Moon, Bell, Search, ChevronDown } from "lucide-react";

interface NavbarProps {
  title: string;
  onMenuClick?: () => void;
}

export default function Navbar({ title, onMenuClick }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-20 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex items-center px-4 lg:px-6 gap-4">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
      >
        <Menu size={20} />
      </button>

      {/* Page title – shown on mobile only (desktop sidebar shows nav) */}
      <h1 className="text-base font-semibold text-slate-900 dark:text-white lg:hidden">{title}</h1>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-400 w-60 cursor-text">
        <Search size={14} />
        <span className="text-sm">Quick search...</span>
        <kbd className="ml-auto text-[10px] bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded px-1.5 py-0.5 text-slate-400 font-mono">⌘K</kbd>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500 transition-colors"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-500">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-900" />
        </button>

        {/* Admin avatar + name */}
        <div className="flex items-center gap-2.5 pl-2 ml-1 border-l border-slate-100 dark:border-slate-800 cursor-pointer group">
          <img
            src="https://i.pravatar.cc/80?img=15"
            alt="Admin"
            className="w-8 h-8 rounded-xl object-cover ring-2 ring-indigo-100 dark:ring-indigo-950"
          />
          <div className="hidden md:block">
            <p className="text-xs font-semibold text-slate-900 dark:text-white leading-none">Admin</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Administrator</p>
          </div>
          <ChevronDown size={13} className="text-slate-400 hidden md:block" />
        </div>
      </div>
    </header>
  );
}
