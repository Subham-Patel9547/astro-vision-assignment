import React from "react";
import { Star, Award, Globe, Users } from "lucide-react";

const CosmicGuide: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-10 px-3 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* top badge */}
        <span className="inline-block bg-purple-100 text-purple-700 text-sm lg:text-sm px-1.5 lg:px-4 py-1 rounded-full font-medium mb-4">
          <Star className="inline-block w-4 h-4 mr-1 -mt-1 text-purple-600" />
          Master Rajesh Sharma - Vedic Astrologer & Spiritual Guide
        </span>

        {/* heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-300 mb-6">
          Meet Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
            Cosmic Guide
          </span>
        </h2>

        {/* description */}
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
          With over 15 years of experience in Vedic Astrology, I have dedicated
          my life to helping individuals discover their true potential through
          the ancient wisdom of the stars. My journey began in the sacred
          temples of India, where I studied under renowned masters of
          astrological sciences.
        </p>

        {/* badges */}
        <div className="flex flex-wrap justify-center gap-3 lg:mb-12">
          <span className="w-full lg:w-auto bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 text-xl lg:text-sm px-4 py-2 rounded-sm font-medium">
            15+ Years Experience
          </span>
          <span className="w-full lg:w-auto bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 text-xl lg:text-sm px-4 py-2 rounded-sm font-medium">
            Certified Astrologer
          </span>
          <span className="w-full lg:w-auto bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 text-xl lg:text-sm px-4 py-2 rounded-sm font-medium">
            Vedic Expert
          </span>
        </div>

        {/* stats */}
        <div className="flex justify-center lg:gap-38 mt-8">
          {/* happy clients guided */}
          <div className="flex flex-col items-center p-6">
            <div className="bg-purple-100 dark:bg-purple-900 p-3">
              <Users className="w-10 h-10 text-purple-600 dark:text-purple-200" />
            </div>
            <h3 className="text-2xl font-bold text-purple-600 dark:text-purple-200">2000+</h3>
            <p className="text-gray-600 dark:text-gray-200 text-sm mt-1">Happy Clients Guided</p>
          </div>

          {/* average rating */}
          <div className="flex flex-col items-center p-6">
            <div className="bg-blue-100 dark:bg-blue-900 p-3">
              <Award className="w-10 h-10 text-blue-500 dark:text-blue-200" />
            </div>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-200">4.9★</h3>
            <p className="text-gray-600 dark:text-gray-200 text-sm mt-1">Average Rating</p>
          </div>

          {/* Countries Served */}
          <div className="flex flex-col items-center p-6">
            <div className="bg-yellow-100 dark:bg-yellow-900 p-3">
              <Globe className="w-10 h-10 text-yellow-600 dark:text-yellow-200" />
            </div>
            <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-200">25+</h3>
            <p className="text-gray-600 dark:text-gray-200 text-sm mt-1">Countries Served</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CosmicGuide;
