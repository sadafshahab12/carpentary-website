import React from "react";

import { CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      id: "kitchens",
      title: "Custom Kitchen Sheets & Cabinetry",
      description:
        "We design and install modern, functional kitchens tailored to your cooking habits and lifestyle. From high-gloss UV sheets to classic solid wood cabinetry, we handle everything.",
      features: [
        "Modular Kitchen Design",
        "UV & Acrylic Sheets",
        "Pantry Units & Pull-outs",
        "Countertop Installation",
      ],
      image:
        "https://woodcreations.pk/wp-content/uploads/2024/05/29dcc9d35e8ea911811af0a8ea1c7252.jpg",
    },
    {
      id: "wardrobes",
      title: "Modern Wardrobes & Bedroom Furniture",
      description:
        "Maximize your storage with our bespoke wardrobe solutions. We build sliding wardrobes, walk-in closets, and custom bedroom sets that blend seamlessly with your interior.",
      features: [
        "Sliding Door Wardrobes",
        "Walk-in Closets",
        "Custom Bed Frames",
        "Dressing Tables",
      ],
      image:
        "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: "interior",
      title: "Interior Work (False Ceiling, Wallpaper, Flooring)",
      description:
        "Complete interior solutions to elevate your home’s ambiance. We specialize in false ceilings, premium wallpaper installation, and wooden flooring.",
      features: [
        "Gypsum False Ceilings",
        "Wooden & Vinyl Flooring",
        "Wall Paneling",
        "Media Walls",
      ],
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: "polish",
      title: "Wood Polish & Restoration",
      description:
        "Restore the natural beauty of your wood. Our expert polishers use high-quality materials to refinish doors, furniture, and floors, protecting them for years to come.",
      features: [
        "Furniture Refinishing",
        "Door & Window Polishing",
        "Floor Sanding & Polishing",
        "Antique Restoration",
      ],
      image:
        "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <section>
      {/* Page Header */}
      <div className="bg-charcoal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Services
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Expert craftsmanship for every corner of your home. We deliver
            quality, durability, and style.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 items-center`}
              >
                <div className="md:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl">
                    <div className="absolute inset-0 bg-wood-brown/10 hover:bg-transparent transition-colors z-10"></div>
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={800}
                      className="w-full h-100 object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="md:w-1/2">
                  <h3 className="text-wood-brown font-bold uppercase tracking-wider text-sm mb-2">
                    Service {index + 1}
                  </h3>
                  <h2 className="text-3xl font-heading font-bold mb-6 text-charcoal">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-gray-700"
                      >
                        <CheckCircle
                          size={20}
                          className="text-wood-brown shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-off-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We understand that every home is unique. Contact us to discuss your
            specific requirements and get a tailored quote.
          </p>
          <Link
            href="/contact"
            className="bg-wood-brown text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4a332a] transition-colors"
          >
            Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
