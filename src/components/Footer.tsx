import React from "react";
import { Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 pt-12 pb-6">
      {/* main footer */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between flex-wrap gap-8">
        {/* logo + description */}
        <div className="flex-1 min-w-[200px]">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <span className="w-6 h-6 bg-green-500 rounded-full inline-block mr-2"></span>
            Pipepro
          </h2>
          <p className="text-sm mb-4">
            Proin pretium sem libero, nec aliquet augue lobortis in. Phasellus
            nibh quam, molestie.
          </p>
          {/* social icons */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full hover:bg-green-500 transition"
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full hover:bg-green-500 transition"
            >
              <Instagram size={16} />
            </a>
            <a
              href="#"
              className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full hover:bg-green-500 transition"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        {/* services */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Drip Detectives</li>
            <li>Leak Stop Specialists</li>
            <li>Pipe Dream Team</li>
            <li>Rapid Repair Squad</li>
            <li>Clear Flow Plumbers</li>
          </ul>
        </div>

        {/* quick links */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Blog</li>
            <li>Testimonials</li>
            <li>FAQs</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* contact info */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
            Contact Info
          </h3>
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mr-3">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-sm">Call Now</p>
              <p className="font-medium">+125 (895) 658 568</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mr-3">
              <MapPin size={18} />
            </div>
            <div>
              <p className="text-sm">Office Address</p>
              <p className="font-medium">66 Broklyant, New India</p>
            </div>
          </div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-gray-300 dark:border-gray-800 mt-8 pt-4 text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between items-center px-4">
        <p>© Pipepro 2024 | All Rights Reserved</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-green-500">
            Privacy & Policy
          </a>
          <a href="#" className="hover:text-green-500">
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
