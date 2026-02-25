"use client";
import React, { useState } from "react";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Kitchen", "Bedroom", "Office", "Living Room"];

  const projects = [
    {
      id: 1,
      title: "Modern Glossy Kitchen",
      category: "Kitchen",
      image:
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
      location: "DHA Phase 6",
    },
    {
      id: 2,
      title: "Luxury Walk-in Closet",
      category: "Bedroom",
      image:
        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?q=80&w=800&auto=format&fit=crop",
      location: "Clifton Block 4",
    },
    {
      id: 3,
      title: "Executive Office Desk",
      category: "Office",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
      location: "Bahria Town",
    },
    {
      id: 4,
      title: "Minimalist TV Unit",
      category: "Living Room",
      image:
        "https://i.pinimg.com/736x/c2/a9/39/c2a939829482c1acf20773ddc9936f2c.jpg",
      location: "DHA Phase 8",
    },
    {
      id: 5,
      title: "Classic Wooden Kitchen",
      category: "Kitchen",
      image:
        "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=800&auto=format&fit=crop",
      location: "PECHS",
    },
    {
      id: 6,
      title: "Master Bedroom Set",
      category: "Bedroom",
      image:
        "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=800&auto=format&fit=crop",
      location: "DHA Phase 5",
    },
    {
      id: 7,
      title: "Conference Room Table",
      category: "Office",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      location: "I.I. Chundrigar Road",
    },
    {
      id: 8,
      title: "Wooden Flooring",
      category: "Living Room",
      image:
        "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop",
      location: "Clifton",
    },
    {
      id: 9,
      title: "L-Shaped Kitchen",
      category: "Kitchen",
      image:
        "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?q=80&w=800&auto=format&fit=crop",
      location: "Gulshan-e-Iqbal",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section>
      {/* Page Header */}
      <div className="bg-charcoal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our Portfolio
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of our finest work. Browse through our gallery to see the
            quality and detail we bring to every project.
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="py-12 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-wood-brown text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="py-16 bg-off-white min-h-150">
        <div className="container mx-auto px-4">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={800}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white border border-white px-4 py-2 rounded-full text-sm font-medium">
                        View Project
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-wood-brown text-xs font-bold uppercase tracking-wider mb-1 block">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-charcoal mb-1">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      <span className="w-2 h-2 bg-gray-300 rounded-full"></span>{" "}
                      {project.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
