"use client";
import React from "react";

import {
  Star,
  ArrowRight,
  Hammer,
  Ruler,
  PaintBucket,
  Home as HomeIcon,
} from "lucide-react";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[80vh] md:h-150 lg:h-187.5 flex items-center pt-20 md:pt-0">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Woodwork Interior"
            width={2000}
            height={1200}
            priority
            className="w-full h-full object-cover shadow-2xl"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6 backdrop-blur-sm">
              Serving DHA, Clifton & Bahria Town
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold leading-tight mb-4 md:mb-6">
              Karachi’s Premier Bespoke{" "}
              <span className="text-amber-500">Woodwork</span> & Interior
              Experts
            </h1>

            <p className="text-base md:text-xl text-gray-200 mb-6 md:mb-8 max-w-2xl leading-relaxed">
              Transforming spaces with exquisite craftsmanship. From custom
              kitchens to luxury wardrobes, we bring your vision to life with
              precision and elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-wood-brown hover:bg-[#4a332a] text-white px-8 py-4 rounded-md font-semibold text-lg transition-all transform hover:-translate-y-0.5 shadow-lg text-center w-full sm:w-auto"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/portfolio"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-charcoal text-white px-8 py-4 rounded-md font-semibold text-lg transition-all text-center w-full sm:w-auto"
              >
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-charcoal text-white py-8 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-gray-700">
            <div className="flex items-center justify-center gap-4 py-2">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <div>
                <p className="font-bold text-lg">4.9/5 Rating</p>
                <p className="text-xs text-gray-400">Based on Google Reviews</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 py-2">
              <div className="bg-gray-800 p-2 rounded-full">
                <Hammer className="text-wood-brown" size={24} />
              </div>
              <div>
                <p className="font-bold text-lg">5+ Years</p>
                <p className="text-xs text-gray-400">Experience in Karachi</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 py-2">
              <div className="bg-gray-800 p-2 rounded-full">
                <HomeIcon className="text-wood-brown" size={24} />
              </div>
              <div>
                <p className="font-bold text-lg">500+ Projects</p>
                <p className="text-xs text-gray-400">Completed Successfully</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-wood-brown/10 rounded-tl-3xl z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-wood-brown/10 rounded-br-3xl z-0"></div>
              <Image
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=1000&auhref=format&fit=crop"
                alt="Carpenter working"
                width={800}
                height={800}
                className="rounded-xl shadow-xl w-full relative z-10"
              />
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-wood-brown font-bold uppercase tracking-wider text-sm mb-2">
                Who We Are
              </h4>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-charcoal">
                Master Craftsmen of Karachi
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Abdul Rasheed & Sons Carpentry has been a trusted name in
                high-end woodwork for over 5 years. We specialize in creating
                bespoke furniture and interior solutions that blend
                functionality with aesthetic appeal.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {`Our team of skilled artisans uses only premium materials to
                ensure durability and elegance. Whether it's a modern kitchen
                renovation in DHA or a classic wardrobe design in Clifton, we
                deliver perfection.`}
              </p>
              <Link
                href="/about"
                className="text-wood-brown font-semibold flex items-center gap-2 hover:gap-3 transition-all"
              >
                Read Our Story <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-wood-brown font-bold uppercase tracking-wider text-sm mb-2">
              Our Expertise
            </h4>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-charcoal">
              Comprehensive Interior Solutions
            </h2>
            <p className="text-gray-600">
              We offer a full range of carpentry and interior services tailored
              to your specific needs and style preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-48 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auhref=format&fit=crop"
                  alt="Modern Kitchen"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-wood-brown/10 rounded-lg flex items-center justify-center text-wood-brown mb-4">
                  <HomeIcon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-heading">
                  Custom Kitchens
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Modern, functional, and stylish kitchen designs with
                  high-quality cabinetry and smart storage solutions.
                </p>
                <Link
                  href="/services"
                  className="text-wood-brown text-sm font-semibold hover:underline"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-48 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1000&auhref=format&fit=crop"
                  alt="Wardrobe"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-wood-brown/10 rounded-lg flex items-center justify-center text-wood-brown mb-4">
                  <Ruler size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-heading">
                  Wardrobes & Furniture
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Bespoke wardrobes, walk-in closets, and bedroom furniture
                  designed to maximize space and elegance.
                </p>
                <Link
                  href="/services"
                  className="text-wood-brown text-sm font-semibold hover:underline"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-48 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1000&auhref=format&fit=crop"
                  alt="Wood Polish"
                  width={800}
                  height={800}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-wood-brown/10 rounded-lg flex items-center justify-center text-wood-brown mb-4">
                  <PaintBucket size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 font-heading">
                  Polish & Restoration
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Expert wood polishing and restoration services to bring your
                  old furniture and fixtures back to life.
                </p>
                <Link
                  href="/services"
                  className="text-wood-brown text-sm font-semibold hover:underline"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 border border-charcoal text-charcoal font-medium rounded-md hover:bg-charcoal hover:text-white transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-wood-brown text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get a free consultation and quote for your next project in Karachi.
          </p>
          <Link
            href="/contact"
            className="bg-white text-wood-brown px-8 py-4 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg inline-block"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
