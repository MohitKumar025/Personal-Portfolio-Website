import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-black-200">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Mohit_kumar. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-indigo-600 transition">
            Twitter
          </a>
          <a href="https://github.com/MohitKumar025" className="hover:text-indigo-600 transition">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/mohitkumar025"
          className="hover:text-indigo-600 transition">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
