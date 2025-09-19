import React from "react";

const projects = [
    {
    id: 1,
    title: "Personal portfolio website",
    description:
      "A reusable React component library built with JavaScript & Tailwind.",
    tags: ["React", "JavaScript", "Tailwind"],
    url: "#",
  },
      {
    id: 2,
    title: "CoinThrive - Smart expense tracker",
    description: "A modern progressive web app (PWA) that helps users track expenses, set budgets, and achieve savings goals. Built with HTML, CSS, and JavaScript, it features AI-driven insights, smart expense categorization, interactive Chart.js analytics, dark/light themes, and export options (CSV/PDF). Designed with responsive UI and smooth animations for a polished, professional user experience.",
    tags: ["HTML & CSS", "JavaScript", "Charts.js analytics","dark/light themes"],
    url: "https://github.com/MohitKumar025/coinThrive-Smart_Expense_tracker.git",
  },  
  {
    id: 3,
    title: "Voice Selfie Web-app",
    description: "Voice Selfie is a browser-based web application that lets users take selfies using voice commands instead of manually clicking a button. ",
    tags: ["HTML & CSS", "JavaScript"],
    url: "https://github.com/MohitKumar025/Voice-selfie-app.git",
  },
   {
    id: 4,
    title: "ToDoKidda",
    description: "A simple and elegant To-Do List Web App built with HTML, CSS, and JavaScript.It lets you add, complete, and delete tasks — with localStorage support to save your todos.",
    tags: ["HTML & CSS", "JavaScript"],
    url: "https://github.com/MohitKumar025/ToDo-Webapp.git",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-slate-900">Projects</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <a
              key={p.id}
              href={p.url}
              className="block rounded-2xl bg-white border border-slate-200 shadow hover:shadow-lg hover:-translate-y-1 transition transform p-6"
            >
              <h3 className="text-xl font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-slate-600">{p.description}</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-full bg-indigo-50 text-indigo-600 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
