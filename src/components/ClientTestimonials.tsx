import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Testimonial {
  name: string;
  feedback: string;
  imageUrl: string;
}

const ClientTestimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/testimonials.json")
      .then((res) => res.json())
      .then((data) => {
        setTestimonials(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center text-lg">Loading...</p>;

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-10 px-3 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* badge */}
        <span className="inline-block bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-200 text-sm font-medium px-4 py-1 rounded-full mb-4">
          Client Testimonials
        </span>

        {/* heading */}
        <h2 className="text-2xl md:text-4xl dark:text-white font-bold mb-4">
          What Our Clients{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
            Say About Us
          </span>
        </h2>

        {/* description */}
        <p className="text-gray-600 dark:text-gray-200 max-w-3xl mx-auto mb-6">
          Discover how our astrological guidance has transformed lives across
          the globe, bringing clarity, purpose, and positive change to thousands
          of satisfied clients.
        </p>

        {/* view all link */}
        <div className="flex justify-end mb-6">
          <a
            href="#"
            className="text-blue-600 font-semibold flex items-center gap-1 hover:underline"
          >
            View All <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* testimonials slider */}
        <Slider {...settings}>
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-3 relative rounded-xl overflow-hidden group shadow-md hover:shadow-lg transition"
            >
              {/* image */}
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-64 object-cover rounded-lg group-hover:scale-105 transition"
              />

              {/* overlay text */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-sm text-gray-300">{item.name}</p>
                <h3 className="text-lg font-semibold text-white">
                  {item.feedback}
                </h3>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default ClientTestimonials;
