import React from "react";
import { heroContent, stats } from "../../data/content";
import Button from "../ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroContent.backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-charcoal/65" />

      {/* Yellow accent stripe */}
      <div className="absolute top-0 left-0 w-full h-1 bg-yellow-500" />

      {/* Content */}
      <div className="relative z-10 container-max px-4 md:px-8 lg:px-16 pt-24 pb-16">
        <div className="max-w-3xl">
          <span className="inline-block text-yellow-400 text-xs font-bold uppercase tracking-widest bg-yellow-500/20 border border-yellow-500/30 px-3 py-1 rounded-full mb-6 animate-fade-in">
            ✦ Community · Learning · Growth
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 animate-fade-up">
            {heroContent.headline}
          </h1>
          <p className="text-white/80 text-base md:text-xl leading-relaxed max-w-2xl mb-10 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            {heroContent.subheadline}
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <Button to={heroContent.ctaPrimary.href} variant="primary">
              {heroContent.ctaPrimary.label}
            </Button>
            <Button to={heroContent.ctaSecondary.href} variant="white">
              {heroContent.ctaSecondary.label}
            </Button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden animate-fade-up" style={{ animationDelay: "0.3s" }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center py-6 px-4 ${
                i < stats.length - 1 ? "md:border-r border-white/20" : ""
              }`}
            >
              <span className="font-heading text-3xl md:text-4xl font-black text-yellow-400">
                {stat.value}
              </span>
              <span className="text-white/70 text-sm mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="w-px h-8 bg-white/30" />
      </div>
    </section>
  );
}
