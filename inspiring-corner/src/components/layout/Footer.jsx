import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Twitter, MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../../data/content";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-full bg-yellow-500 flex items-center justify-center text-charcoal font-heading font-black text-lg">
                IC
              </span>
              <span className="font-heading font-bold text-xl">{siteConfig.name}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              {siteConfig.description}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: siteConfig.socialLinks.instagram, label: "Instagram" },
                { icon: Facebook, href: siteConfig.socialLinks.facebook, label: "Facebook" },
                { icon: Youtube, href: siteConfig.socialLinks.youtube, label: "YouTube" },
                { icon: Twitter, href: siteConfig.socialLinks.twitter, label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 hover:text-charcoal transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-yellow-400 mb-4 text-sm uppercase tracking-widest">
              Navigate
            </h4>
            <ul className="space-y-2">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Programs", "/programs"],
                ["Media", "/media"],
                ["Team", "/team"],
                ["Blog", "/blog"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-white/60 hover:text-yellow-400 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-semibold text-yellow-400 mb-4 text-sm uppercase tracking-widest">
              Get Involved
            </h4>
            <ul className="space-y-2">
              {[
                ["Join Sessions", "/join"],
                ["Volunteer", "/join#volunteer"],
                ["Donate", "/donate"],
                ["Contact Us", "/contact"],
                ["Privacy Policy", "/privacy"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="text-white/60 hover:text-yellow-400 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-yellow-400 mb-4 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-yellow-400" />
                {siteConfig.location}
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Mail size={16} className="shrink-0 text-yellow-400" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-yellow-400 transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-sm">
                <Phone size={16} className="shrink-0 text-yellow-400" />
                {siteConfig.phone}
              </li>
            </ul>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Made with 💛 in Kashmir</p>
        </div>
      </div>
    </footer>
  );
}
