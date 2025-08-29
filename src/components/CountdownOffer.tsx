import React, { useEffect, useState } from "react";
import { Calendar } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownOffer: React.FC = () => {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 24); // Example: 24 days from now

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +targetDate - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-gradient-to-br from-yellow-200 via-pink-100 to-blue-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-10 px-3 md:px-12 lg:px-20 text-center">
      <div className="max-w-3xl mx-auto">
        {/* title */}
        <h3 className="text-lg dark:text-white font-semibold mb-2">Join Our Webinar</h3>
        <h2 className="text-3xl md:text-4xl dark:text-white font-bold mb-4">
          Limited-Time{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
            Offer!
          </span>
        </h2>

        {/* description */}
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Get 'The Guide' now and enjoy a special one-month free access to our
          upcoming AI-scoring platform with over 5000 test questions. Act fast –
          this offer expires in:
        </p>

        {/* countdown timer */}
        <div className="flex justify-center gap-4 mb-8">
          {Object.entries(timeLeft).map(([unit, value], index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-950 shadow rounded-lg px-4 py-3 text-center"
            >
              <p className="text-2xl font-bold text-blue-600">{value}</p>
              <span className="text-sm uppercase text-gray-500 dark:text-gray-300">{unit}</span>
            </div>
          ))}
        </div>

        {/* button */}
        <a
          href="#"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition"
        >
          <Calendar className="w-5 h-5" />
          Visit Now
        </a>
      </div>
    </section>
  );
};

export default CountdownOffer;
