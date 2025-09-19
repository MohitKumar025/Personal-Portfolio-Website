import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-3xl mx-auto px-6 py-20 text-center">
      <h2 className="text-3xl font-bold text-slate-900">Get in Touch</h2>
      <p className="mt-4 text-slate-600">
        Have a project in mind or just want to say hi? Let’s connect.
      </p>
      <form
        action="https://formspree.io/f/yourFormId"
        method="POST"
        className="mt-8 grid gap-4"
      >
        <input
          type="text"
          name="name"
          required
          placeholder="Your name"
          className="w-full rounded-full border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-full border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-indigo-500"
        />
        <textarea
          name="message"
          required
          rows="5"
          placeholder="Your message..."
          className="w-full rounded-2xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium shadow-lg hover:shadow-xl transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
