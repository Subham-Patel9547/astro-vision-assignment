import React, { useState } from "react";
import { Play, Video, Users, Clock } from "lucide-react";

interface VideoItem {
  title: string;
  views: string;
  duration: string;
}

const videos: VideoItem[] = [
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
  {
    title: "Understanding Your Birth Chart",
    views: "25K",
    duration: "15:32",
  },
];

const VideoWisdom: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"trending" | "popular">(
    "trending"
  );

  return (
    <section className=" bg-gray-50 dark:bg-gray-900 py-10 px-3 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* badge */}
        <span className="inline-flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-200 text-sm px-4 py-1 rounded-full font-medium mb-4">
          <Play className="w-4 h-4" />
          Video Content
        </span>

        {/* heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Video{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
            Wisdom
          </span>
        </h2>

        {/* description */}
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8 text-sm lg:text-base">
          Explore the mysteries of astrology through our comprehensive video
          library, featuring detailed explanations and practical guidance for
          your spiritual journey.
        </p>

        {/* tabs button */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("trending")}
            className={`flex items-center gap-2 px-4 lg:px-6 py-2 rounded-lg font-medium text-white transition ${
              activeTab === "trending"
                ? "bg-purple-600"
                : "bg-purple-300 hover:bg-purple-400"
            }`}
          >
            <Video className="w-4 h-4" />
            Trending Video
          </button>
          <button
            onClick={() => setActiveTab("popular")}
            className={`flex items-center gap-2 px-4 lg:px-6 py-2 rounded-lg font-medium text-white transition ${
              activeTab === "popular"
                ? "bg-purple-600"
                : "bg-purple-300 hover:bg-purple-400"
            }`}
          >
            <Play className="w-4 h-4" />
            Popular Video
          </button>
        </div>

        {/* video cards */}
        <div className="flex flex-wrap justify-center gap-6">
          {videos.map((video, index) => (
            <div
              key={index}
              className="w-full sm:w-[48%] lg:w-[31%] bg-gray-200 dark:bg-gray-800 h-68 sm:h-56 md:h-64 rounded-xl overflow-hidden shadow-sm relative group"
            >
              {/* duration */}
              <span className="absolute bottom-16 right-0 bg-gray-100/35 dark:bg-gray-950  text-black dark:text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </span>

              {/* video info */}
              <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-950 bg-opacity-90 p-3">
                <h3 className="text-sm text-start font-bold text-gray-800 dark:text-gray-300 mb-1">
                  {video.title}
                </h3>
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300 text-xs">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {video.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {video.duration}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoWisdom;
