"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi"; // hamburger & close icons

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "products", label: "Products" },
  { id: "impact", label: "Impact" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false); // close menu after click
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#f9f1e1] border-b border-gray-300 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-semibold text-[var(--color-brown-900)] tracking-wide">
          UncleBoss
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-[var(--color-brown-900)] text-lg">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className="cursor-pointer hover:text-[var(--color-brown-500)] transition-colors"
              onClick={() => handleScroll(link.id)}
            >
              {link.label}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[var(--color-brown-900)] text-3xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu (animated) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden bg-[#f9f1e1] border-t border-gray-300 shadow-lg"
          >
            <ul className="flex flex-col items-center py-6 space-y-6 text-lg text-[var(--color-brown-900)] font-medium">
              {navLinks.map((link) => (
                <motion.li
                  key={link.id}
                  onClick={() => handleScroll(link.id)}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer hover:text-[var(--color-brown-500)]"
                >
                  {link.label}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
