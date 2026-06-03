import React from "react";
import { donationContent } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";
import { Heart } from "lucide-react";

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Support the Mission"
        subtitle="Your contribution keeps our programs free and accessible for everyone."
      />

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <SectionHeader label="Donate" title={donationContent.headline} subtitle={donationContent.description} />

          {/* Impact items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {donationContent.impactItems.map((item) => (
              <div key={item.amount} className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 text-center hover:border-yellow-500 cursor-pointer transition-colors group">
                <span className="font-heading text-4xl font-black text-yellow-600 group-hover:text-yellow-700">
                  {item.amount}
                </span>
                <p className="text-gray-600 text-sm mt-2">{item.impact}</p>
              </div>
            ))}
          </div>

          {/* Donation details */}
          <div className="bg-charcoal text-white rounded-2xl p-8 text-center">
            <Heart size={40} className="text-yellow-400 mx-auto mb-4" fill="currentColor" />
            <h3 className="font-heading text-2xl font-bold mb-2">How to Donate</h3>
            <p className="text-white/70 mb-4">
              Send your contribution via UPI or bank transfer. Every rupee goes directly to our programs.
            </p>
            <div className="inline-block bg-yellow-500 text-charcoal rounded-xl px-6 py-4 font-bold text-lg mb-4">
              UPI: {donationContent.upiId}
            </div>
            <p className="text-white/50 text-sm">
              For larger donations or bank transfers, please contact us directly.
            </p>
            <div className="mt-6">
              <Button to="/contact" variant="white">Get in Touch for Other Ways to Give</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
