import React from "react";

const skills = [
  "React.js",
  "JavaScript",
  "Tailwind CSS",
  "HTML5 & CSS3",
  "mongoDB",
  "git & GitHub",
  "Promt Engineering",
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-slate-900">Skills & Tech</h2>
      <div className="mt-10 flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
