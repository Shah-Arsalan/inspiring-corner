import React from "react";
import { aboutContent } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import CTABanner from "../components/sections/CTABanner";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Inspiring Corner"
        subtitle="Learn who we are, what drives us, and what we stand for."
      />

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader label="Our Story" title="How It All Began" centered={false} />
              <p className="text-gray-600 leading-relaxed text-lg">{aboutContent.story}</p>
            </div>
            <img
              src={aboutContent.image}
              alt="Inspiring Corner"
              className="rounded-2xl w-full h-80 object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-charcoal">
        <div className="container-max grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-yellow-500 rounded-2xl p-8 md:p-10">
            <span className="text-4xl mb-4 block">🌟</span>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-3">Our Vision</h3>
            <p className="text-charcoal/80 text-lg leading-relaxed">{aboutContent.vision}</p>
          </div>
          <div className="bg-white/10 border border-white/10 rounded-2xl p-8 md:p-10">
            <span className="text-4xl mb-4 block">🎯</span>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-white/80 text-lg leading-relaxed">{aboutContent.mission}</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-offwhite">
        <div className="container-max">
          <SectionHeader label="What We Stand For" title="Core Values" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutContent.values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border-l-4 border-yellow-500">
                <span className="text-3xl mb-3 block">{v.icon}</span>
                <h4 className="font-heading font-bold text-xl text-charcoal mb-2">{v.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
