import { useState } from "react";
import HeroSection from "../components/home/HeroSection";
import UrlForm from "../components/home/UrlForm";
import UrlCard from "../components/home/UrlCard";
import FeatureSection from "../components/home/FeatureSection";

const Home = () => {

  const [shortUrl, setShortUrl] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-r from-cyan-100 via-white to-blue-100 px-4 py-10">

      <div className="max-w-4xl mx-auto">

        <HeroSection />

        <UrlForm setShortUrl={setShortUrl} />

        {shortUrl && (
          <UrlCard shortUrl={shortUrl} />
        )}

        <FeatureSection />

      </div>

    </div>
  );
};

export default Home;