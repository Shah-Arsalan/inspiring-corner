import React, { useState } from "react";
import { siteConfig } from "../data/content";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import Button from "../components/ui/Button";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to your backend / Formspree / EmailJS
    setSubmitted(true);
  };

  return (
    <>
      <PageHero title="Contact Us" subtitle="We'd love to hear from you. Reach out anytime." />

      <section className="section-padding bg-offwhite">
        <div className="container-max grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <SectionHeader label="Get in Touch" title="Let's Connect" centered={false} />
            <div className="space-y-6 mb-8">
              {[
                { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
                { icon: MapPin, label: "Location", value: siteConfig.location, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-charcoal" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mb-1">{label}</p>
                    {href ? (
                      <a href={href} className="text-charcoal font-medium hover:text-yellow-600 transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-charcoal font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-2xl font-semibold hover:bg-green-600 transition-colors shadow-md"
            >
              <MessageCircle size={22} />
              Message us on WhatsApp
            </a>

            {/* Map placeholder */}
            <div className="mt-8 bg-gray-200 rounded-2xl h-48 flex items-center justify-center overflow-hidden">
              {/* 
                TODO: Replace with a real map embed.
                Example: <iframe src="https://maps.google.com/maps?q=Kashmir&output=embed" ... />
              */}
              <div className="text-center text-gray-500">
                <MapPin size={32} className="mx-auto mb-2" />
                <p className="text-sm font-medium">Kashmir, India</p>
                <p className="text-xs mt-1">Embed your Google Maps link here</p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <SectionHeader label="Message Us" title="Send a Message" centered={false} />
            {submitted ? (
              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
                <CheckCircle size={48} className="text-yellow-500 mx-auto mb-4" />
                <h3 className="font-heading font-bold text-2xl text-charcoal mb-2">Message Sent! 💛</h3>
                <p className="text-gray-600">We'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name", label: "Your Name", type: "text", placeholder: "Full name" },
                  { name: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                  { name: "subject", label: "Subject", type: "text", placeholder: "How can we help?" },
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
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-1">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows={5}
                    required
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-charcoal focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 transition-all resize-none"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full justify-center py-4">
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
