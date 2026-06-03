import React from "react";
import { siteConfig } from "../data/content";
import PageHero from "../components/ui/PageHero";

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="How we handle your information." />
      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl prose prose-lg text-gray-600">
          <p className="text-sm text-gray-400">Last updated: January 2025</p>

          <h2 className="font-heading text-2xl font-bold text-charcoal mt-8 mb-3">1. Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your name, email address, and phone number when you register for sessions or contact us.
          </p>

          <h2 className="font-heading text-2xl font-bold text-charcoal mt-8 mb-3">2. How We Use Your Information</h2>
          <p>
            We use your information to communicate about upcoming sessions, send community updates, and improve our programs. We do not sell your data to third parties.
          </p>

          <h2 className="font-heading text-2xl font-bold text-charcoal mt-8 mb-3">3. Data Security</h2>
          <p>
            We take reasonable measures to protect your personal information. However, no internet transmission is 100% secure.
          </p>

          <h2 className="font-heading text-2xl font-bold text-charcoal mt-8 mb-3">4. Contact</h2>
          <p>
            If you have questions about this policy, please contact us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-yellow-600 hover:underline">
              {siteConfig.email}
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
