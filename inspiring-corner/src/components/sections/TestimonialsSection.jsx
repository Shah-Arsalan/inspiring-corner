import React from "react";
import { testimonials } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-charcoal overflow-hidden">
      <div className="container-max">
        <SectionHeader
          label="Community Voices"
          title={<span className="text-white">What Our Members Say</span>}
          subtitle={
            <span className="text-white/60">
              Real stories from the people who make Inspiring Corner what it is.
            </span>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`rounded-2xl p-6 md:p-8 ${
                i % 2 === 0 ? "bg-white/10 border border-white/10" : "bg-yellow-500"
              }`}
            >
              <p
                className={`text-base md:text-lg leading-relaxed mb-6 font-medium ${
                  i % 2 === 0 ? "text-white/90" : "text-charcoal"
                }`}
              >
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                />
                <div>
                  <p className={`font-semibold ${i % 2 === 0 ? "text-white" : "text-charcoal"}`}>
                    {t.name}
                  </p>
                  <p className={`text-sm ${i % 2 === 0 ? "text-white/50" : "text-charcoal/60"}`}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
