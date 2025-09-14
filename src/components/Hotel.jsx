import React from "react";

const Hotel = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-gray-900">POPULAR HOTELS</h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 italic">
        At Jingle Holiday Bazar we provide the best hotel facilities,
        both National and International.
      </p>

      {/* Grid of cards */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto px-6">

        {/* Card 1 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg bg-white">
          <div className="overflow-hidden">
            <img
              src="/hotel1.png"
              alt="Taj Aravali Resort & Spa"
              className="w-full h-72 object-cover transition-transform duration-1500 ease-in-out hover:scale-230"
            />
          </div>
          <h1 className="text-xl font-semibold text-blue-500 underline mt-3">
            Taj Aravali Resort & Spa
          </h1>
          <p className="text-base md:text-lg px-4 pb-4">
            Prices for Taj Aravali Resort and Spa, one of the best hotels in India, 
            start at ₹12,999+ per night.
          </p>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg bg-white">
          <div className="overflow-hidden">
            <img
              src="/hotel2.png"
              alt="Hideout Premiere"
              className="w-full h-72 object-cover transition-transform duration-1500 ease-in-out hover:scale-230"
            />
          </div>
          <h1 className="text-xl font-semibold text-blue-500 mt-3">
            Hideout Premiere
          </h1>
          <p className="text-base md:text-lg px-4 pb-4">
            Hideout Resorts is a collection of elegantly designed hotels in Goa 
            offering the chance to enjoy Goa’s beaches. Prices start at ₹4,499+.
          </p>
        </div>

        {/* Card 3 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg bg-white">
          <div className="overflow-hidden">
            <img
              src="/hotel3.png"
              alt="Hotel Mountain Face, Manali"
              className="w-full h-72 object-cover transition-transform duration-1500 ease-in-out hover:scale-230"
            />
          </div>
          <h1 className="text-xl font-semibold text-blue-500 mt-3">
            Hotel Mountain Face, Manali
          </h1>
          <p className="text-base md:text-lg px-4 pb-4">
            Set in Manāli, Hotel Mountain Face by Snow City Hotels offers 
            a restaurant, free private parking, a shared lounge, and a garden. 
            Prices start at ₹1,440+ per night.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Hotel;
