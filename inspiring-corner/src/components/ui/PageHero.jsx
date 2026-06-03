import React from "react";

export default function PageHero({ title, subtitle, bgColor = "bg-yellow-500" }) {
  return (
    <section className={`${bgColor} pt-28 pb-16 px-4`}>
      <div className="container-max text-center">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-charcoal/70 text-lg md:text-xl max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
