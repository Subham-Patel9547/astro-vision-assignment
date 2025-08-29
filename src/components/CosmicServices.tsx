import React from "react";
import {
  Heart,
  Briefcase,
  BookOpen,
  Gem,
  Sun,
  Clock,
  Users,
  Star,
} from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
}

const services: Service[] = [
  {
    title: "Birth Chart Reading",
    description:
      "Complete natal chart analysis revealing your personality, strengths, and life path",
    icon: <Sun className="w-6 h-6" />,
    color: "text-yellow-400 dark:text-yellow-100",
    bgColor: "bg-yellow-50 dark:bg-yellow-900",
    borderColor: "border border-yellow-400",
  },
  {
    title: "Love & Relationships",
    description:
      "Compatibility analysis and guidance for romantic relationships and marriage",
    icon: <Heart className="w-6 h-6" />,
    color: "text-red-400 dark:text-red-100",
    bgColor: "bg-red-50 dark:bg-red-900",
    borderColor: "border border-red-400",
  },
  {
    title: "Career Guidance",
    description:
      "Professional path analysis and timing for career changes and opportunities",
    icon: <Briefcase className="w-6 h-6" />,
    color: "text-blue-400 dark:text-blue-100",
    bgColor: "bg-blue-50 dark:bg-blue-900",
    borderColor: "border border-blue-400",
  },
  {
    title: "Vedic Astrology",
    description:
      "Traditional Indian astrology with precise calculations and remedial measures",
    icon: <BookOpen className="w-6 h-6" />,
    color: "text-violet-400 dark:text-violet-100",
    bgColor: "bg-violet-50 dark:bg-violet-900",
    borderColor: "border border-violet-400",
  },
  {
    title: "Vastu Consultation",
    description:
      "Harmonizing your living and working spaces with cosmic energies",
    icon: <Users className="w-6 h-6" />,
    color: "text-emerald-400 dark:text-emerald-100",
    bgColor: "bg-emerald-50 dark:bg-emerald-900",
    borderColor: "border border-emerald-400",
  },
  {
    title: "Gemstone Therapy",
    description:
      "Personalized gemstone recommendations for enhancing positive energies",
    icon: <Gem className="w-6 h-6" />,
    color: "text-blue-400 dark:text-blue-100",
    bgColor: "bg-blue-50 dark:bg-blue-900",
    borderColor: "border border-blue-400",
  },
  {
    title: "Muhurat Selection",
    description:
      "Auspicious timing selection for important life events and ceremonies",
    icon: <Clock className="w-6 h-6" />,
    color: "text-teal-400 dark:text-teal-100",
    bgColor: "bg-teal-50 dark:bg-teal-900",
    borderColor: "border border-teal-400",
  },
  {
    title: "Spiritual Guidance",
    description:
      "Meditation practices and spiritual development based on your cosmic blueprint",
    icon: <Star className="w-6 h-6" />,
    color: "text-amber-400 dark:text-amber-100",
    bgColor: "bg-amber-50 dark:bg-amber-900",
    borderColor: "border border-amber-400",
  },
];

const CosmicServices: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-yellow-200 via-pink-100 to-blue-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-10 px-3 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* top badge */}
        <span className="inline-block bg-purple-100 dark:bg-purple-800 text-purple-700 dark:text-purple-200 text-sm px-4 py-1 rounded-full font-medium mb-4">
          Astrological Services
        </span>

        {/* heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Comprehensive{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
            Cosmic Services
          </span>
        </h2>

        {/* description */}
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
          Discover a wide range of astrological services designed to illuminate
          your path, enhance your well-being, and guide you towards your highest
          potential.
        </p>

        {/* services */}
        <div className="flex flex-wrap justify-center gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className={`sm:w-[48%] lg:w-[23%] bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg p-6 transition transform hover:-translate-y-2 text-center ${service.borderColor}`}
            >
              {/* Icon */}
              <div
                className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${service.bgColor} ${service.color}`}
              >
                {service.icon}
              </div>
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {service.title}
              </h3>
              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CosmicServices;
