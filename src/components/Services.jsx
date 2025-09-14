// import React from "react";

// export default function Services() {
//   return (
//     <section className="py-16 bg-gray-50 text-center">
//       {/* Heading */}
//       <h2 className="text-3xl font-bold text-gray-900">OUR SERVICES</h2>
//       <p className="mt-4 max-w-3xl mx-auto text-gray-600">
//         At Jingle Holiday Bazar, we are committed to ensuring that you save on
//         every trip and every holiday booking you make with us by bringing you
//         the best price deals; be it flights, tours or hotels.
//       </p>

//       {/* Cards */}
//       <div className="mt-12 grid gap-8 md:grid-cols-3 max-w-6xl mx-auto px-6">
        
//         {/* Card 1 */}
//         <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
//           <div className="text-4xl text-green-600">🏠</div>
//           <h3 className="mt-4 text-xl font-semibold text-gray-800">
//             Jingle Holiday Bazar Homestays
//           </h3>
//           <p className="mt-2 text-gray-600">
//             Book Villas, Apartments and Resorts. Jingle Holiday Bazar.com
//             ventured into Homestays in 2015, offering great experiences to
//             customers and benefits to hosts.
//           </p>
//           <button className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
//             Read More
//           </button>
//         </div>

//         {/* Card 2 */}
//         <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
//           <div className="text-4xl text-green-600">🏨</div>
//           <h3 className="mt-4 text-xl font-semibold text-gray-800">
//             Jingle Holiday Bazar Hotels
//           </h3>
//           <p className="mt-2 text-gray-600">
//             Book Hotels with Jingle Holiday Bazar.com across Indian cities,
//             from leisure to business trips. Comfort and best value guaranteed.
//           </p>
//           <button className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
//             Read More
//           </button>
//         </div>

//         {/* Card 3 */}
//         <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition">
//           <div className="text-4xl text-green-600">✈️</div>
//           <h3 className="mt-4 text-xl font-semibold text-gray-800">
//             Jingle Holiday Bazar Flights
//           </h3>
//           <p className="mt-2 text-gray-600">
//             Book flights online with Jingle Holiday Bazar.com. Save more while
//             traveling for business or leisure with our exclusive deals.
//           </p>
//           <button className="mt-4 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
//             Read More
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }









import React from "react";

export default function Services() {
  return (
    <section className="py-16 bg-gray-50 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-900">OUR SERVICES</h2>
      <p className="mt-4 max-w-3xl mx-auto text-gray-600">
        At Jingle Holiday Bazar, we are committed to ensuring that you save on
        every trip and every holiday booking you make with us by bringing you
        the best price deals; be it flights, tours or hotels.
      </p>

      {/* Cards */}
      <div className="mt-12 grid gap-8 md:grid-cols-3 max-w-6xl mx-auto px-6">
        
        {/* Card 1 */}
        <div className="group [perspective:1000px]">
          <div className="relative h-64 w-full rounded-lg shadow-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front */}
            <div className="absolute inset-0 bg-white p-6 rounded-lg flex flex-col justify-center items-center [backface-visibility:hidden]">
              <div className="text-4xl text-green-600">🏠</div>
              <h3 className="mt-4 text-xl font-semibold text-gray-800">
                Homestays
              </h3>
            </div>
            {/* Back */}
            <div className="absolute inset-0 bg-gray-900 text-white p-6 rounded-lg flex flex-col justify-center items-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <p>
                Book Villas, Apartments and Resorts. Offering great experiences
                to customers and benefits to hosts.
              </p>
              <button className="mt-4 bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="group [perspective:1000px]">
          <div className="relative h-64 w-full rounded-lg shadow-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front */}
            <div className="absolute inset-0 bg-white p-6 rounded-lg flex flex-col justify-center items-center [backface-visibility:hidden]">
              <div className="text-4xl text-green-600">🏨</div>
              <h3 className="mt-4 text-xl font-semibold text-gray-800">
                Hotels
              </h3>
            </div>
            {/* Back */}
            <div className="absolute inset-0 bg-gray-900 text-white p-6 rounded-lg flex flex-col justify-center items-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <p>
                Book Hotels across Indian cities, from leisure to business trips.
              </p>
              <button className="mt-4 bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="group [perspective:1000px]">
          <div className="relative h-64 w-full rounded-lg shadow-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front */}
            <div className="absolute inset-0 bg-white p-6 rounded-lg flex flex-col justify-center items-center [backface-visibility:hidden]">
              <div className="text-4xl text-green-600">✈️</div>
              <h3 className="mt-4 text-xl font-semibold text-gray-800">
                Flights
              </h3>
            </div>
            {/* Back */}
            <div className="absolute inset-0 bg-gray-900 text-white p-6 rounded-lg flex flex-col justify-center items-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <p>
                Book flights online with exclusive deals for business & leisure.
              </p>
              <button className="mt-4 bg-white text-gray-900 px-4 py-2 rounded-lg hover:bg-gray-200">
                Read More
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


