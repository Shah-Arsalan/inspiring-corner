import React from "react";
import { Link } from "react-router-dom";

export default function Button({ children, href, to, variant = "primary", className = "", ...props }) {
  const base = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer";
  const variants = {
    primary: "bg-yellow-500 text-charcoal hover:bg-yellow-600 shadow-md hover:shadow-lg active:scale-95",
    outline: "border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-charcoal active:scale-95",
    dark: "bg-charcoal text-white hover:bg-gray-800 active:scale-95",
    white: "bg-white text-charcoal hover:bg-yellow-50 shadow-md active:scale-95",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  return <button className={cls} {...props}>{children}</button>;
}
