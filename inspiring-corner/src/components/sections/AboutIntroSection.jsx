import React from "react";
import { aboutContent } from "../../data/content";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";

export default function AboutIntroSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full bg-yellow-400 rounded-2xl" />
            <img
              src={aboutContent.image}
              alt="Inspiring Corner community"
              className="relative z-10 rounded-2xl w-full h-64 sm:h-80 md:h-96 object-cover shadow-xl"
            />
            <div className="absolute -bottom-4 -right-4 bg-yellow-500 text-charcoal font-heading font-bold text-lg rounded-xl px-5 py-3 z-20 shadow-lg">
              Since 2020 🌱
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionHeader
              label="Our Story"
              title="A Space to Inspire and Be Inspired"
              centered={false}
            />
            <p className="text-gray-600 leading-relaxed mb-6">{aboutContent.story}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <h4 className="font-heading font-bold text-charcoal mb-2">Our Vision</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{aboutContent.vision}</p>
              </div>
              <div className="bg-charcoal text-white rounded-xl p-4">
                <h4 className="font-heading font-bold text-yellow-400 mb-2">Our Mission</h4>
                <p className="text-white/80 text-sm leading-relaxed">{aboutContent.mission}</p>
              </div>
            </div>

            <Button to="/about">Learn More About Us</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
