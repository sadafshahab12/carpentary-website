import React from "react";

import {
  Phone,
  Mail,
  MapPin,

  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { BsFacebook, BsInstagram } from "react-icons/bs";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-wood-brown rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl">
                AR
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight">
                  Abdul Rasheed
                </span>
                <span className="text-xs text-gray-400 font-medium tracking-wider">
                  & SONS CARPENTRY
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Karachi’s premier bespoke woodwork and interior experts. We bring
              over 5 years of craftsmanship excellence to DHA, Clifton, and
              Bahria Town.
            </p>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-wood-brown transition-colors"
              >
                <BsFacebook size={18} />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-wood-brown transition-colors"
              >
                <BsInstagram size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-wood-brown pl-3">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Home", "Services", "Portfolio", "About", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={
                        item === "Home"
                          ? "/"
                          : `/${item.toLowerCase().replace(" ", "-")}`
                      }
                      className="text-gray-400 hover:text-wood-brown transition-colors text-sm flex items-center gap-2"
                    >
                      <ArrowRight size={14} className="text-wood-brown" />{" "}
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-wood-brown pl-3">
              Our Services
            </h3>
            <ul className="space-y-3">
              {[
                "Custom Kitchens",
                "Wardrobes & Furniture",
                "False Ceilings",
                "Wood Polishing",
                "Flooring Solutions",
                "Office Interiors",
              ].map((item) => (
                <li
                  key={item}
                  className="text-gray-400 text-sm flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 bg-wood-brown rounded-full"></span>{" "}
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-wood-brown pl-3">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-wood-brown shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">
                  56, Phase V, DHA Karachi, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-wood-brown shrink-0" size={18} />
                <Link
                  href="tel:+923155076966"
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  +92 315 5076966
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-wood-brown shrink-0" size={18} />
                <Link
                  href="mailto:info@abdulrasheedcarpentry.com"
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  info@abdulrasheedcarpentry.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Abdul Rasheed & Sons Carpentry.
            All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-gray-500">
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
