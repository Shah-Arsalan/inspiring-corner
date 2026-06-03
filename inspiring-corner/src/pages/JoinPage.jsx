import React, { useState } from "react";
import { joinContent } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";
import { CheckCircle } from "lucide-react";

export default function JoinPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to your backend / form service (e.g. Formspree, EmailJS)
    setSubmitted(true);
  };

  return (
    <>
      <PageHero title="Join Inspiring Corner" subtitle="Be part of a community that learns, grows, and inspires together." />

      {/* Join Form */}
      <section className="section-padding bg-white" id="join">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader label="Join Sessions" title="Register to Join" centered={false} />
            {submitted ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
                <CheckCircle size={48} className="text-yellow-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-2xl text-charcoal mb-2">Welcome aboard! 🎉</h3>
                <p className="text-gray-600">
                  We've received your registration. We'll reach out to you soon with details about upcoming sessions.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                  { name: "phone", label: "Phone / WhatsApp", type: "tel", placeholder: "+91 98765 43210" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-semibold text-charcoal mb-1">{field.label}</label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">I'm interested in</label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
                  >
                    <option value="">Select a program...</option>
                    <option>Offline Sessions</option>
                    <option>Reading Sessions</option>
                    <option>Workshops</option>
                    <option>Trips</option>
                    <option>Special Series</option>
                    <option>All Programs</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">Message (optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us a bit about yourself..."
                    rows={4}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all resize-none"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full justify-center py-4">
                  Submit Registration
                </Button>
              </form>
            )}
          </div>

          {/* Guidelines & Volunteer */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading font-bold text-2xl text-charcoal mb-4">Membership Guidelines</h3>
              <ul className="space-y-3">
                {joinContent.membershipGuidelines.map((g, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
                    <span className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-charcoal font-bold text-xs shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>

            <div id="volunteer">
              <h3 className="font-heading font-bold text-2xl text-charcoal mb-4">Volunteer Roles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {joinContent.volunteerRoles.map((v) => (
                  <div key={v.role} className="bg-offwhite rounded-xl p-4 border border-yellow-100">
                    <h4 className="font-semibold text-charcoal text-sm mb-1">{v.role}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
