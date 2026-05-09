import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-bold text-cyan-400"
        >
          URL Shortener
        </Link>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="text-white hover:text-cyan-400"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg"
          >
            Register
          </Link>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;