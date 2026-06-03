import React from "react";
import { programs } from "../../data/content";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";

export default function ProgramsSection({ preview = false }) {
  const displayPrograms = preview ? programs.slice(0, 3) : programs;

  return (
    <section className="section-padding bg-offwhite">
      <div className="container-max">
        <SectionHeader
          label="What We Do"
          title="Programs & Activities"
          subtitle="From reading circles to mountain trips — discover all the ways you can engage, learn, and grow with Inspiring Corner."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displayPrograms.map((program) => (
            <div
              key={program.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-yellow-500 text-charcoal text-xs font-bold px-3 py-1 rounded-full">
                  {program.frequency}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{program.icon}</span>
                  <h3 className="font-heading font-bold text-lg text-charcoal">{program.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>
              </div>
            </div>
          ))}
        </div>

        {preview && (
          <div className="text-center mt-12">
            <Button to="/programs" variant="dark">
              View All Programs
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
