import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../data/content";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Media", href: "/media" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setOpen(false), [location]);

  const isHome = location.pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-max px-4 md:px-8 lg:px-16 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-yellow-500 flex items-center justify-center text-charcoal font-heading font-black text-lg shadow-md group-hover:scale-105 transition-transform">
            IC
          </span>
          <span
            className={`font-heading font-bold text-lg hidden sm:block transition-colors ${
              scrolled || !isHome ? "text-charcoal" : "text-white"
            }`}
          >
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.href
                  ? "bg-yellow-500 text-charcoal"
                  : scrolled || !isHome
                  ? "text-charcoal hover:bg-yellow-50"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/join"
            className="ml-2 px-5 py-2 bg-yellow-500 text-charcoal font-semibold rounded-full text-sm hover:bg-yellow-600 transition-colors shadow-sm"
          >
            Join Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled || !isHome ? "text-charcoal" : "text-white"
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-yellow-100 shadow-xl">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                  location.pathname === link.href
                    ? "bg-yellow-500 text-charcoal"
                    : "text-charcoal hover:bg-yellow-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/join"
              className="mt-2 px-4 py-3 bg-yellow-500 text-charcoal font-semibold rounded-xl text-center"
            >
              Join Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
