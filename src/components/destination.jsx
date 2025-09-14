
import React from "react";
import image2 from "../assets/image.png";

export default function Destinations() {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
        POPULAR DESTINATION IN INDIA
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600 italic text-sm md:text-base">
        India is a vibrant land of startling contrasts where both the traditional
        and modern worlds meet. The world's seventh largest nation by area and
        the second largest in terms of population, India boasts a rich heritage
        that's the result of centuries of different cultures and religions
        leaving their mark.
      </p>

      {/* Grid Layout */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 max-w-6xl mx-auto px-4 md:px-6">
        {/* Left side - one full height image */}
        <div className="relative rounded-lg overflow-hidden shadow-lg group">
          <img
            src={image2}
            alt="Punjab"
            className="w-full h-[300px] md:h-[540px] object-cover transform group-hover:scale-210 transition duration-1500 ease-in-out"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h3 className="text-white text-xl md:text-2xl font-semibold">Punjab</h3>
          </div>
        </div>

        {/* Right side - two stacked images */}
        <div className="grid gap-6">
          {/* Top Image */}
          <div className="relative rounded-lg overflow-hidden shadow-lg group">
            <img
              src="/sikkim.png"
              alt="Gangtok, Sikkim"
              className="w-full h-[150px] md:h-[260px] object-cover transform group-hover:scale-210 transition duration-1500 ease-in-out"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h3 className="text-white text-xl md:text-2xl font-semibold">
                Gangtok, Sikkim
              </h3>
            </div>
          </div>

          {/* Bottom Image */}
          <div className="relative rounded-lg overflow-hidden shadow-lg group">
            <img
              src="/agra.png"
              alt="Jaipur, Rajasthan"
              className="w-full h-[150px] md:h-[260px] object-cover transform group-hover:scale-210 transition duration-1500 ease-in-out"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h3 className="text-white text-xl md:text-2xl font-semibold">
                Jaipur, Rajasthan
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
