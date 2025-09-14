import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-blue-400 to-blue-700 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8">
        
        
        <div>
          <h3 className="text-xl font-bold">Jingle Holiday Bazar</h3>
          <p className="mt-2 text-sm">
            Travel with us from here to anywhere...
          </p>
          <p className="mt-4 text-sm">📞 +91 8506922777 / +91 8506944777</p>
          <p className="mt-2 text-sm">📧 jingleholidaybazar@gmail.com</p>
          <p className="mt-2 text-sm">📧 thejingleholidaybazar@gmail.com</p>
          <p className="mt-2 text-sm">💬 24/7 Dedicated Customer Support</p>
        </div>

        
        <div>
          <h4 className="text-lg font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>› Home</li>
            <li>› About Us</li>
            <li>› Blog list</li>
            <li>› Destinations</li>
            <li>› Hotels</li>
            <li>› Gallery</li>
          </ul>
        </div>

      
        <div>
          <h4 className="text-lg font-semibold">Domestic Packages</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>› Uttarakhand</li>
            <li>› Mumbai</li>
            <li>› Ladakh</li>
            <li>› Meghalaya</li>
            <li>› North East India</li>
            <li>› Rajasthan</li>
          </ul>
        </div>

       
        <div>
          <h4 className="text-lg font-semibold">International Packages</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>› Maldives</li>
            <li>› Singapore</li>
            <li>› Switzerland</li>
            <li>› Saudi Arabia</li>
            <li>› Thailand</li>
            <li>› Dubai</li>
          </ul>
        </div>

     
        <div>
          <h4 className="text-lg font-semibold">Yatra</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>› Mata Vaishno</li>
            <li>› Kedarnath</li>
            <li>› Badrinath</li>
            <li>› Char Dham Yatra</li>
            <li>› Ramayana Yatra</li>
            <li>› 9 Devi Yatra</li>
          </ul>
        </div>
      </div>


      <div className="mt-12 border-t border-blue-300 pt-6 text-center text-sm">
        <p>
          Powered By <span className="text-yellow-300">Namrata Universal</span> | 
          All Rights are Reserved by Jingleholidaybazar
        </p>

       
        <div className="mt-4 flex justify-center space-x-6 text-lg">
          <a href="#" className="hover:text-yellow-300">🌐</a>
          <a href="#" className="hover:text-yellow-300">📘</a>
          <a href="#" className="hover:text-yellow-300">🐦</a>
          <a href="#" className="hover:text-yellow-300">📸</a>
          <a href="#" className="hover:text-yellow-300">💼</a>
        </div>
      </div>
    </footer>
  );
}
