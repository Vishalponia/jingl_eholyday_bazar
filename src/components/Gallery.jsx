import React from "react";
import { motion } from "framer-motion";

const destinations = [
  { name: "New Delhi", image: "/delhi.png" },
  { name: "Shimla", image: "/shimla.png" },
  { name: "Agra", image: "/agra.png" },
  { name: "Kullu and Manali", image: "/manali.png" },
  { name: "Mussoorie and Dehradun", image: "/america.png" },
  { name: "Dalhousie", image: "/sikkim.png" }, // ✅ fixed missing slash
  { name: "Jim Corbett National Park", image: "/jim.png" },
  { name: "Amritsar", image: "/amritsar.png" },
];

export default function Gallery() {
  return (
    <section className="py-12 bg-white">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-3">
        Gallery
      </h2>
      <p className="text-center text-gray-600 mb-8 italic text-sm md:text-base">
        At Jingle Holiday Bazar All Over India Destination Gallery
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {destinations.map((place, index) => (
          <motion.div
            key={index}
            initial={{ scale: 1.2, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
            className="bg-white rounded-lg shadow-md overflow-hidden group"
          >
            {/* Image */}
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-52 md:h-60 object-cover transform transition-transform duration-500 group-hover:scale-110"
            />
            {/* Caption */}
            <h3 className="text-center bg-green-500 text-base md:text-lg font-semibold py-3 text-gray-900">
              {place.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
