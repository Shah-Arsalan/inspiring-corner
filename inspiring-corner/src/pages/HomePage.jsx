import React from "react";
import HeroSection from "../components/sections/HeroSection";
import AboutIntroSection from "../components/sections/AboutIntroSection";
import ProgramsSection from "../components/sections/ProgramsSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import CTABanner from "../components/sections/CTABanner";
import { blogPosts } from "../data/content";
import { Link } from "react-router-dom";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <ProgramsSection preview />
      <TestimonialsSection />

      {/* Blog preview */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader
            label="From the Blog"
            title="Stories & Insights"
            subtitle="Reflections, lessons, and updates from the Inspiring Corner community."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article key={post.id} className="group bg-offwhite rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">{post.category}</span>
                  <h3 className="font-heading font-bold text-lg text-charcoal mt-1 mb-2 leading-tight">{post.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                  <p className="text-xs text-gray-400 mt-3">{post.date} · {post.author}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button to="/blog" variant="outline">Read All Posts</Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
