"use client"; 

import React, { useState } from "react";
import { Menu, X, Phone, MapPin } from "lucide-react";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation"; 
import { cn } from "../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-wood-brown text-white py-2 text-xs sm:text-sm hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2">
              <Phone size={14} /> +92 315 5076966
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> 56, Phase V, DHA Karachi
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-wood-brown rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl">
              AR
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg leading-tight text-charcoal">
                Abdul Rasheed
              </span>
              <span className="text-xs text-wood-brown font-medium tracking-wider">
                & SONS CARPENTRY
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "font-medium text-sm transition-colors hover:text-wood-brown uppercase tracking-wide",
                  pathname === link.path
                    ? "text-wood-brown font-semibold"
                    : "text-gray-600",
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-wood-brown text-white px-5 py-2.5 rounded-md font-medium text-sm hover:bg-[#4a332a] transition-colors shadow-sm"
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-charcoal"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={cn(
                    "block py-2 font-medium text-base border-b border-gray-50 last:border-0",
                    pathname === link.path
                      ? "text-wood-brown"
                      : "text-gray-600",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block w-full text-center bg-wood-brown text-white py-3 rounded-md font-medium mt-4"
                onClick={() => setIsOpen(false)}
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
