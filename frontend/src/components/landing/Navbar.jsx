import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Stethoscope,
  User,
  UserPlus,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <Stethoscope
            size={34}
            className="text-cyan-600"
          />

          <h1 className="text-3xl font-bold text-slate-800">
            MediVision AI
          </h1>

        </div>

        {/* Desktop Menu */}

        <nav className="hidden md:flex items-center gap-10 text-lg font-medium">

          <Link
            to="/features"
            className="hover:text-cyan-600 transition"
          >
            Features
          </Link>

          <Link
            to="/how-it-works"
            className="hover:text-cyan-600 transition"
          >
            How It Works
          </Link>

          <Link
            to="/about"
            className="hover:text-cyan-600 transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-cyan-600 transition"
          >
            Contact
          </Link>

        </nav>

       <div className="hidden md:flex items-center gap-4">

  {/* Login */}

  <button
    onClick={() => navigate("/login")}
    className="flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-white font-semibold hover:bg-cyan-700 transition"
  >
    <User size={20} />
    Login
  </button>

  {/* Register */}

  <button
    onClick={() => navigate("/register")}
    className="flex items-center gap-2 rounded-xl border-2 border-cyan-600 px-6 py-3 font-semibold text-cyan-600 hover:bg-cyan-600 hover:text-white transition"
  >
    <UserPlus size={20} />
    Register
  </button>

</div>

        {/* Mobile Menu */}

        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}

      {isOpen && (

        <div className="md:hidden bg-white shadow-lg">

          <Link
            to="/features"
            className="block px-8 py-4 hover:bg-slate-100"
          >
            Features
          </Link>

          <Link
            to="/how-it-works"
            className="block px-8 py-4 hover:bg-slate-100"
          >
            How It Works
          </Link>

          <Link
            to="/about"
            className="block px-8 py-4 hover:bg-slate-100"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="block px-8 py-4 hover:bg-slate-100"
          >
            Contact
          </Link>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-cyan-600 text-white py-4 font-semibold"
          >
            Login
          </button>

        </div>

      )}

    </header>
  );
}

export default Navbar;