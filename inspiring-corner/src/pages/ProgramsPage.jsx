import React from "react";
import { programs } from "../data/content";
import PageHero from "../components/ui/PageHero";
import CTABanner from "../components/sections/CTABanner";

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Programs & Activities"
        subtitle="Everything we run — from reading circles to mountain trips. Find your fit."
      />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="group bg-offwhite rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden h-52">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-yellow-500 text-charcoal text-xs font-bold px-3 py-1 rounded-full">
                    {program.frequency}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{program.icon}</span>
                    <h3 className="font-heading font-bold text-xl text-charcoal">{program.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
                  <button className="mt-4 text-yellow-600 font-semibold text-sm hover:text-yellow-700 transition-colors flex items-center gap-1">
                    Learn more →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to Join a Program?"
        subtitle="All our programs are open and free to join. Just show up ready to learn."
        primaryLabel="Register Now"
        primaryTo="/join"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  );
}
