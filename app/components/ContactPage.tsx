"use client"
import React, { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert("Thank you for your inquiry! We will contact you shortly.");
    setFormData({
      name: "",
      phone: "",
      area: "",
      service: "",
      message: "",
    });
  };

  return (
    <section>
      {/* Page Header */}
      <div className="bg-charcoal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {`Ready to start your project? We're here to help.`}
          </p>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info & Map */}
            <div>
              <h2 className="text-3xl font-heading font-bold mb-8 text-charcoal">
                Get in Touch
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">
                      Visit Our Workshop
                    </h3>
                    <p className="text-gray-600">
                      56, Phase V, DHA Karachi, Pakistan
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Mon - Sat: 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Call Us</h3>
                    <p className="text-gray-600">
                      <Link
                        href="tel:+923155076966"
                        className="hover:text-wood-brown transition-colors"
                      >
                        +92 315 5076966
                      </Link>
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Available for WhatsApp inquiries
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Us</h3>
                    <p className="text-gray-600">
                      <Link
                        href="mailto:info@abdulrasheedcarpentry.com"
                        className="hover:text-wood-brown transition-colors"
                      >
                        info@abdulrasheedcarpentry.com
                      </Link>
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl overflow-hidden shadow-lg h-75 bg-gray-100 relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.633637693666!2d67.0566373150017!3d24.80798898407865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33ce000000001%3A0x0!2zMjTCsDQ4JzI4LjgiTiA2N8KwMDMnMzEuOCJF!5e0!3m2!1sen!2s!4v1625648956235!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-off-white p-8 md:p-10 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-heading font-bold mb-6 text-charcoal">
                Request a Free Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wood-brown focus:border-transparent outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wood-brown focus:border-transparent outline-none transition-all"
                      placeholder="03XX-XXXXXXX"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="area"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Area
                    </label>
                    <select
                      id="area"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wood-brown focus:border-transparent outline-none transition-all bg-white"
                    >
                      <option value="">Select Area</option>
                      <option value="DHA Phase 1-8">DHA Phase 1-8</option>
                      <option value="Clifton">Clifton</option>
                      <option value="Bahria Town">Bahria Town</option>
                      <option value="PECHS">PECHS</option>
                      <option value="Gulshan-e-Iqbal">Gulshan-e-Iqbal</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Service Required
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wood-brown focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Select Service</option>
                    <option value="Custom Kitchen">Custom Kitchen</option>
                    <option value="Wardrobes">Wardrobes</option>
                    <option value="Interior Work">Interior Work</option>
                    <option value="Wood Polishing">Wood Polishing</option>
                    <option value="Flooring">Flooring</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wood-brown focus:border-transparent outline-none transition-all"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-wood-brown text-white py-4 rounded-lg font-bold text-lg hover:bg-[#4a332a] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  <Send size={20} /> Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
