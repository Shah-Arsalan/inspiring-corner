import React from "react";
import { blogPosts } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";

export default function BlogPage() {
  return (
    <>
      <PageHero title="Blog" subtitle="Stories, reflections, and updates from the Inspiring Corner community." />

      <section className="section-padding bg-offwhite">
        <div className="container-max">
          <SectionHeader label="Latest Posts" title="From the Community" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="overflow-hidden h-52">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-charcoal mt-3 mb-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="text-charcoal text-sm font-semibold">{post.author}</p>
                      <p className="text-gray-400 text-xs">{post.date}</p>
                    </div>
                    <span className="text-yellow-600 font-semibold text-sm group-hover:gap-2 transition-all flex items-center gap-1">
                      Read →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
