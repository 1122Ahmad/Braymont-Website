import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/real", label: "Real Estate" },
  { to: "/impressum", label: "Impressum" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const getNavLinkClass = ({ isActive }) =>
    `transition-colors ${
      isActive ? "text-invest-orange" : "text-invest-white hover:text-invest-orange"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-invest-black/95 text-invest-white shadow-md backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
            <div className="w-8 h-8 rounded-full bg-invest-orange flex items-center justify-center text-black font-bold">
              BA
            </div>
            <span className="text-lg font-semibold tracking-wide">
              Braymont Asset Group
            </span>
          </Link>

          <div className="hidden md:flex space-x-6 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={getNavLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden text-invest-white hover:text-invest-orange transition-colors"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-invest-gray/40 pt-3 space-y-3 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={getNavLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
