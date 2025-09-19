import React from "react";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-medium text-indigo-600">Frontend Engineer</p>
          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
            Crafting modern, minimal, and performant web experiences
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            I specialize in React.js, JavaScript, and Tailwind CSS — designing
            interfaces that are fast, accessible, and visually striking.
          </p>
          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
            >
              Get in Touch
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl p-6 border border-slate-200 shadow-lg bg-white hover:-translate-y-2 hover:shadow-2xl transition transform">
            <div className="h-56 bg-gradient-to-br from-indigo-100 via-white to-pink-50 rounded-lg flex items-center justify-center">
              <p className="text-slate-400">[Project Preview Here]</p>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold">Featured Work</h3>
              <p className="text-sm text-slate-500 mt-1">
                Showcasing design systems, performant UI, and smooth interactions.
              </p>
            </div>
          </div>
          <div
            className="absolute -z-10 -right-8 -bottom-8 w-40 h-40 rounded-full bg-gradient-to-tr from-indigo-300 to-pink-300 opacity-40 blur-3xl"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
