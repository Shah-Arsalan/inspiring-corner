import React from "react";
import { team } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import { Instagram, Linkedin } from "lucide-react";
import CTABanner from "../components/sections/CTABanner";

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Our Team"
        subtitle="Meet the passionate people behind Inspiring Corner."
      />

      {/* Core team */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeader label="Core Team" title="The People Driving the Mission" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.core.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative mb-5 mx-auto w-40 h-40">
                  <div className="absolute inset-0 bg-yellow-400 rounded-full transform group-hover:scale-105 transition-transform" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="relative z-10 w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
                  />
                </div>
                <h3 className="font-heading font-bold text-xl text-charcoal">{member.name}</h3>
                <p className="text-yellow-600 font-semibold text-sm mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  {member.social.instagram && (
                    <a
                      href={member.social.instagram}
                      className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors text-charcoal"
                    >
                      <Instagram size={14} />
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors text-charcoal"
                    >
                      <Linkedin size={14} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contributors */}
      <section className="section-padding bg-offwhite">
        <div className="container-max">
          <SectionHeader label="Contributors" title="Our Amazing Volunteers" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {team.contributors.map((member) => (
              <div key={member.name} className="text-center group">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-2 border-2 border-white shadow-md group-hover:border-yellow-400 transition-colors"
                />
                <p className="font-semibold text-charcoal text-sm">{member.name}</p>
                <p className="text-gray-500 text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Want to Join the Team?"
        subtitle="We're always looking for passionate volunteers and contributors."
        primaryLabel="Volunteer with Us"
        primaryTo="/join#volunteer"
        secondaryLabel="Contact Team"
        secondaryTo="/contact"
      />
    </>
  );
}
