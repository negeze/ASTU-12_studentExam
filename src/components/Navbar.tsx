import { useState } from "react";
import logo from "../assets/ae.jpg";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleAuthAction = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-indigo-600 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform duration-200">
            <img
              src={logo}
              alt="AE Exam Logo"
              className="w-10 h-10 rounded-full bg-white p-1 object-cover shadow"
            />

            <div>
              <h1 className="text-white text-xl md:text-2xl font-bold">
                AE Exam
              </h1>
              <p className="text-xs text-purple-100 hidden sm:block">
                Grade 12 Entrance Preparation
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="/home"
              className="text-white hover:text-purple-200 transition-colors font-medium"
            >
              exam
            </a>

            
          </div>

          {/* Desktop Auth Button */}
          

          {/* Mobile Menu Button */}
          <div className="md:hidden">) : (</div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-purple-500 py-4">
            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="text-white px-2 py-2 rounded hover:bg-purple-500"
              >
                Home
              </a>

              <a
                href="#"
                className="text-white px-2 py-2 rounded hover:bg-purple-500"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
