

import React from "react";

export default function Globaldest() {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        POPULAR DESTINATION IN WORLD
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 italic text-sm md:text-base">
        Explore breathtaking international destinations with us. From vibrant
        cities to serene landscapes, find your dream escape across the globe.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-6xl mx-auto px-4 md:px-6">
        {/* Card 1 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg group">
          <img
            src="/america.png"
            alt="AMERICA"
            className="w-full h-60 md:h-80 object-cover transform transition-transform duration-2000 ease-in-out group-hover:scale-210"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h3 className="text-white text-xl md:text-2xl font-semibold">
              AMERICA
            </h3>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg group">
          <img
            src="/japan.png"
            alt="JAPAN, TOKYO"
            className="w-full h-60 md:h-80 object-cover transform transition-transform duration-2000 ease-in-out group-hover:scale-210"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h3 className="text-white text-xl md:text-2xl font-semibold">
              JAPAN, TOKYO
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
