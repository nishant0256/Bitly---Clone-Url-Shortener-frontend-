import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">

      <h1 className="text-8xl font-bold text-cyan-500">
        404
      </h1>

      <p className="text-2xl text-gray-600 mt-4 mb-6">
        Page Not Found
      </p>

      <Link
        to="/"
        className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-2xl"
      >
        Go Home
      </Link>

    </div>
  );
};

export default NotFound;