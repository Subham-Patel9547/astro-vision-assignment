import React from "react";
import HeroSection from "./components/HeroSection";
import CosmicGuide from "./components/CosmicGuide";
import CosmicServices from "./components/CosmicServices";
import VideoWisdom from "./components/VideoWisdom";
import ClientTestimonials from "./components/ClientTestimonials";
import CountdownOffer from "./components/CountdownOffer";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <HeroSection />
      <CosmicGuide />
      <CosmicServices />
      <VideoWisdom />
      <ClientTestimonials />
      <CountdownOffer />
      <Footer />
    </div>
  );
};

export default App;
