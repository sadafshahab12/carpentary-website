import React from "react";

import { Home } from "lucide-react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section>
      <div className="min-h-[60vh] flex items-center justify-center bg-off-white px-4">
        <div className="text-center">
          <h1 className="text-9xl font-heading font-bold text-wood-brown mb-4">
            404
          </h1>
          <h2 className="text-3xl font-bold text-charcoal mb-6">
            Page Not Found
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-wood-brown text-white px-8 py-3 rounded-md font-semibold hover:bg-[#4a332a] transition-colors shadow-md"
          >
            <Home size={20} /> Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
