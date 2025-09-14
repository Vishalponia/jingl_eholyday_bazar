import React, { useEffect, useRef } from "react";
import img from "../assets/badrinathbanner.jpg";
import img1 from "../assets/image.png";
import img2 from "../assets/download1.png";

export default function Home() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += 2; // horizontal scroll

        // reset to start when reaching end
        if (
          scrollRef.current.scrollLeft >=
          scrollRef.current.scrollWidth - scrollRef.current.clientWidth
        ) {
          scrollRef.current.scrollLeft = 0;
        }
      }
    }, 20); // speed

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-screen overflow-hidden">
      {/* Scrolling container */}
      <div
        ref={scrollRef}
        className="flex h-full w-full overflow-x-hidden"
      >
        <img
          src={img}
          alt="Banner 1"
          className="w-full h-full object-cover flex-shrink-0"
        />
        <img
          src={img1}
          alt="Banner 2"
          className="w-full h-full object-cover flex-shrink-0"
        />
        <img
          src={img2}
          alt="Banner 3"
          className="w-full h-full object-cover flex-shrink-0"
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-snug">
            Welcome to Jingle Holiday Bazar
          </h1>
          <p className="mt-3 text-sm sm:text-base md:text-lg">
            Your Journey from Here to Anywhere ✈️
          </p>
          <button className="mt-5 bg-yellow-400 text-black px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-lg hover:bg-yellow-500 text-sm sm:text-base">
            Explore Packages
          </button>
        </div>
      </div>
    </div>
  );
}

