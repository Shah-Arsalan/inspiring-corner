import React from "react";
import Button from "../ui/Button";

export default function CTABanner({
  title = "Ready to Be Part of Something Meaningful?",
  subtitle = "Join hundreds of young people who are learning, growing, and creating impact with Inspiring Corner.",
  primaryLabel = "Join a Session",
  primaryTo = "/join",
  secondaryLabel = "Donate",
  secondaryTo = "/donate",
}) {
  return (
    <section className="section-padding bg-yellow-500">
      <div className="container-max text-center">
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-charcoal max-w-3xl mx-auto leading-tight">
          {title}
        </h2>
        <p className="mt-4 text-charcoal/70 text-base md:text-lg max-w-xl mx-auto mb-8">
          {subtitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button to={primaryTo} variant="dark">{primaryLabel}</Button>
          <Button to={secondaryTo} variant="outline">{secondaryLabel}</Button>
        </div>
      </div>
    </section>
  );
}
