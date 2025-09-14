import React from "react";

const Features = () => {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        FEATURED TOURS IN INDIA
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 italic text-sm md:text-base">
        India is a vibrant land of startling contrasts where both the traditional
        and modern worlds meet. The world's seventh largest tourist nation by
        area and the second largest in terms of population.
      </p>

      {/* Grid of cards */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto px-4 md:px-6">

        {/* Card 1 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <div className="overflow-hidden">
            <img
              src="/thiksi.png"
              alt="Thiksey Monastery"
              className="w-full h-60 md:h-80 object-cover transform transition-transform duration-1500 ease-in-out hover:scale-210"
            />
          </div>
          <h1 className="text-xl md:text-2xl text-blue-500 underline mt-3">
            Week At Thiksey Monastery
          </h1>
          <p className="text-base md:text-lg px-2">
            This 12-storey complex hosts over 500 monks and is considered to be
            one of the most beautiful Buddhist monasteries in all of Ladakh.
            Thiksey Gompa will enlighten you with knowledge about Buddhist
            culture, lifestyle, scriptures, statues and even paintings.
          </p>
        </div>

        {/* Card 2 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <div className="overflow-hidden">
            <img
              src="/manali.png"
              alt="Solang Valley"
              className="w-full h-60 md:h-80 object-cover transform transition-transform duration-1500 ease-in-out hover:scale-210"
            />
          </div>
          <h1 className="text-xl md:text-2xl text-blue-500 mt-3">
            Week At Solang Valley, Manali
          </h1>
          <p className="text-base md:text-lg px-2">
            A mini valley located at about 8400 feet above sea level, Solang
            Nala is a short drive away from Manali. If you are looking for
            snow-based activities and sports, winters are the best time to visit.
          </p>
        </div>

        {/* Card 3 */}
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          <div className="overflow-hidden">
            <img
              src="/culture.png"
              alt="Punjab"
              className="w-full h-60 md:h-80 object-cover transform transition-transform duration-1500 ease-in-out hover:scale-210"
            />
          </div>
          <h1 className="text-xl md:text-2xl text-blue-500 mt-3">
            Vibrant Culture & Heritage
          </h1>
          <p className="text-base md:text-lg px-2">
            Punjab is known for its vibrant culture, golden fields, and rich
            heritage. A land of food, festivals, and warmth that welcomes
            everyone with open arms.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Features;
