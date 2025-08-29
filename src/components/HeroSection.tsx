import React, { useEffect, useState, type JSX } from "react";
import {
  CalendarDays,
  Phone,
  Users,
  Bookmark,
  Clock,
  Stars,
  ThumbsUp,
  ShieldCheck,
} from "lucide-react";

interface Badge {
  label: string;
  icon: string;
}

interface HeroData {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  badges: Badge[];
}

const HeroSection: React.FC = () => {
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/hero.json")
      .then((res) => res.json())
      .then((data) => {
        setHeroData(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center text-lg">Loading...</p>;

  // icons for badges
  const iconsBadges: Record<string, JSX.Element> = {
    Star: <Stars size={16} className="text-purple-600" />,
    ThumbsUp: <ThumbsUp size={16} className="text-purple-600" />,
    ShieldCheck: <ShieldCheck size={16} className="text-purple-600" />,
  };

  return (
    <section className="bg-gradient-to-br from-yellow-200 via-pink-100 to-blue-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-10 px-3 md:px-12 lg:px-20">
      <div className=" flex  flex-col-reverse lg:flex-row items-center justify-between gap-12">
        {/* left content */}
        <div className="flex-1 text-center lg:text-left">
          {/* badge */}
          <span className="inline-block bg-purple-100 text-purple-700 text-sm px-4 py-1 rounded-full font-medium mb-4">
            Certified Vedic Astrologer
          </span>

          {/* heading */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {heroData.title.split("Cosmic")[0]}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Cosmic
            </span>{" "}
            <br />
            Destiny
          </h1>

          {/* subtitle */}
          <p className="text-gray-600 dark:text-gray-300 max-w-lg mb-6">
            {heroData.subtitle}
          </p>

          {/* dynamic badges */}
          <div className="flex flex-wrap gap-3 justify-start lg:justify-start mb-6">
            {heroData.badges.map((badge, index) => (
              <div
                key={index}
                className="w-full lg:w-auto text-center flex items-center justify-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow"
              >
                {iconsBadges[badge.icon]}
                <span className="text-sm text-center font-medium text-gray-700 dark:text-gray-200">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>

          {/* buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
            <a
              href={heroData.ctaLink}
              className=" w-full lg:w-auto flex items-center justify-center gap-2 primary-bg-color hover:bg-blue-800 text-white px-6 py-3 cursor-pointer font-bold rounded-lg shadow-lg transition"
            >
              <CalendarDays size={20} />
              {heroData.ctaText}
            </a>

            <button className="w-full lg:w-auto flex items-center justify-center gap-2 border cursor-pointer font-bold border-purple-400 text-black dark:text-gray-200 px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <Phone size={20} />
              Call now
            </button>
          </div>

          {/* stats */}
          <div className="flex lg:gap-4 justify-center lg:justify-start">
            <div className="w-full lg:w-auto">
              <div className="flex justify-center lg:justify-start items-end">
                <Users size={36} className="primary-text-color" />
                <p className="font-bold text-3xl primary-text-color">1B+</p>
              </div>
              <p className="text-gray-900 dark:text-gray-300 text-sm font-bold">
                Followers social media
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <div className="flex justify-center lg:justify-start items-end">
                <Bookmark size={36} className="primary-text-color" />{" "}
                <p className="font-bold text-3xl primary-text-color">1B+</p>
              </div>
              <p className="text-gray-900 dark:text-gray-300 text-sm font-bold">
                Registration booked{" "}
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <div className="flex justify-center lg:justify-start items-end">
                <Clock size={36} className="primary-text-color" />
                <p className="font-bold text-3xl primary-text-color">1B+</p>
              </div>
              <p className="text-gray-900 dark:text-gray-300 text-sm font-bold">
                Year of experience
              </p>
            </div>
          </div>
        </div>

        {/* right image */}
        <div className=" relative flex justify-center">
          <div className=" w-72 h-96 p-5 rounded-t-full rounded-b-full border-4 border-purple-200 shadow-xl">
            <img
              src={heroData.imageUrl}
              alt="Astrologer"
              className="w-full h-full object-cover rounded-t-full rounded-b-full"
            />
            {/* decorative elements */}
            <div className="absolute top-6 left-9 w-6 h-6 bg-yellow-300 rounded-full"></div>
            <div className="absolute bottom-6 right-6 w-8 h-8 bg-purple-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* services cards */}
      <div className="flex flex-wrap justify-center gap-6 mt-5 lg:mt-10">
        {/* birth card */}
        <div className="sm:w-[48%] md:w-[31%] bg-white dark:bg-gray-800 rounded-xl border border-purple-500 shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="/images/birth-chart.jpeg"
            alt="Birth Chart"
            className="w-12 h-12 mx-auto mb-4 rounded-xl"
          />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Birth Chart Analysis
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Complete personality analysis and life path guidance through your
            cosmic blueprint
          </p>
        </div>

        {/* gemstone card */}
        <div className="sm:w-[48%] md:w-[31%] bg-white dark:bg-gray-800 rounded-xl border border-sky-400 shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="/images/gemstone.jpeg"
            alt="Gemstone Therapy"
            className="w-12 h-12 mx-auto mb-4 rounded-xl"
          />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Gemstone Therapy
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Personalized gemstone recommendations to enhance positive energies
            and well-being
          </p>
        </div>

        {/* vastu card */}
        <div className="sm:w-[48%] md:w-[31%] bg-white dark:bg-gray-800 rounded-xl border border-pink-600 shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="/images/vastu.jpeg"
            alt="Vastu Consultation"
            className="w-12 h-12 mx-auto mb-4 rounded-xl"
          />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Vastu Consultation
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Harmonize your living spaces with ancient principles for prosperity
            and peace
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
