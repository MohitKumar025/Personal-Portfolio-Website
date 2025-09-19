import React from "react";

export default function Blog() {
  return (
    <section id="blog" className="bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-slate-900">Thoughts</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Improving Performance",
              desc: "How small wins cut load times in half.",
            },
            {
              title: "Design Tokens for Teams",
              desc: "Scaling design systems with tokens.",
            },
            {
              title: "Motion Design in UI",
              desc: "Using animations to guide users naturally.",
            },
          ].map((post, i) => (
            <article
              key={i}
              className="rounded-2xl bg-white border border-slate-200 shadow hover:shadow-lg hover:-translate-y-1 transition p-6"
            >
              <h3 className="font-semibold text-lg text-slate-900">
                {post.title}
              </h3>
              <p className="mt-2 text-slate-600 text-sm">{post.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
