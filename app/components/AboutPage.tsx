import React from "react";
import { Award, Users, Clock, ThumbsUp } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section>
      {/* Page Header */}
      <div className="bg-charcoal text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            About Us
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Building trust through quality craftsmanship and dedication.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <Image
                src="https://images.unsplash.com/photo-1601160458000-2b11f9fa1a0e?q=80&w=1000&auto=format&fit=crop"
                alt="Carpenter tools"
                width={800}
                height={800}
                className="rounded-xl shadow-2xl w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-heading font-bold mb-6 text-charcoal">
                Our Story
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                Founded on the principles of integrity and excellence,{" "}
                <strong>Abdul Rasheed & Sons Carpentry</strong> has grown from a
                small workshop to one of {`Karachi's`} most respected names in
                interior woodwork.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                With over 5 years of dedicated service in high-end areas like
                DHA, Clifton, and Bahria Town, we have mastered the art of
                blending traditional carpentry techniques with modern design
                trends. We believe that every piece of wood tells a story, and
                our job is to shape it into something beautiful and functional
                for your home.
              </p>
              <div className="border-l-4 border-wood-brown pl-6 py-2 italic text-gray-700 text-lg">
                {`"Quality is not an act, it is a habit. We don't just build
                furniture; we build relationships."`}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-off-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4 text-charcoal">
              Why Choose Us?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We stand apart through our commitment to quality and customer
              satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Premium Quality</h3>
              <p className="text-gray-600 text-sm">
                We use only the finest materials, from solid wood to high-grade
                laminates.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown mx-auto mb-6">
                <Clock size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Timely Delivery</h3>
              <p className="text-gray-600 text-sm">
                We respect your time and adhere strictly to project timelines.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">Skilled Team</h3>
              <p className="text-gray-600 text-sm">
                Our carpenters are experienced artisans with years of hands-on
                expertise.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-wood-brown/10 rounded-full flex items-center justify-center text-wood-brown mx-auto mb-6">
                <ThumbsUp size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Satisfaction Guaranteed
              </h3>
              <p className="text-gray-600 text-sm">
                {`We don't leave until you are 100% happy with the final result.`}
              </p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
