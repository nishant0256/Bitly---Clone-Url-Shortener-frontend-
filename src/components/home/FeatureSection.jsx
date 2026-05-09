import { FaBolt, FaShieldAlt, FaLink } from "react-icons/fa";

const FeatureSection = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-16">

      <div className="bg-white p-6 rounded-3xl shadow-xl text-center">

        <div className="flex justify-center mb-4">

          <FaBolt className="text-4xl text-cyan-500" />

        </div>

        <h2 className="text-2xl font-bold mb-2">
          Fast
        </h2>

        <p className="text-gray-500">
          Instantly shorten long URLs in seconds.
        </p>

      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl text-center">

        <div className="flex justify-center mb-4">

          <FaShieldAlt className="text-4xl text-cyan-500" />

        </div>

        <h2 className="text-2xl font-bold mb-2">
          Secure
        </h2>

        <p className="text-gray-500">
          Safe and reliable URL management system.
        </p>

      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl text-center">

        <div className="flex justify-center mb-4">

          <FaLink className="text-4xl text-cyan-500" />

        </div>

        <h2 className="text-2xl font-bold mb-2">
          Easy
        </h2>

        <p className="text-gray-500">
          Copy and share shortened links easily.
        </p>

      </div>

    </div>
  );
};

export default FeatureSection;