import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-md">
            MK
          </div>
          <h1 className="text-lg font-semibold text-slate-900">Mohit Kumar</h1>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#projects" className="hover:text-slate-900 transition">
            Projects
          </a>
          <a href="#about" className="hover:text-slate-900 transition">
            About
          </a>
          <a href="#skills" className="hover:text-slate-900 transition">
            Skills
          </a>
          <a href="#contact" className="hover:text-slate-900 transition">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
