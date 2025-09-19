import React from "react";

export default function About() {
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-slate-900">About Me</h2>
      <p className="mt-6 text-lg text-slate-600">
        I build web applications with a focus on performance, accessibility, and
        delightful user interactions. I enjoy translating complex problems into
        elegant, reusable solutions.
      </p>
      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
        <li className="p-4 rounded-xl bg-white shadow border border-slate-100">
          <strong className="block text-slate-900">Focus</strong>
          <span className="text-slate-600">Performance & Accessibility</span>
        </li>
        <li className="p-4 rounded-xl bg-white shadow border border-slate-100">
          <strong className="block text-slate-900">Stack</strong>
          <span className="text-slate-600">React.js, JavaScript, Tailwind</span>
        </li>
        <li className="p-4 rounded-xl bg-white shadow border border-slate-100">
          <strong className="block text-slate-900">Approach</strong>
          <span className="text-slate-600">Component-driven & Scalable</span>
        </li>
        <li className="p-4 rounded-xl bg-white shadow border border-slate-100">
          <strong className="block text-slate-900">Availability</strong>
          <span className="text-slate-600">Open to opportunities</span>
        </li>
      </ul>
    </section>
  );
}
