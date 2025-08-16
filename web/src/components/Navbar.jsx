import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/useAuth";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className={`fixed w-[70%] left-1/2 transform -translate-x-1/2 z-50 rounded-2xl transition-all duration-300 ${
        scrolled ? "bg-[#E31837] h-14" : "bg-[#E31837]/30 h-20"
      } top-1`}
      style={{ backdropFilter: "blur(5px)" }}
    >
      <div className="container mx-auto flex justify-between items-center px-6 h-full">
        {/* Logo */}
        <Link to="/">
          <img
            src="/images/logo.png"
            alt="Bagara Box 220"
            style={{ width: "50px" }}
            className="transition-all duration-300"
          />
        </Link>

        {/* Hamburger Menu for Mobile */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
              />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <ul
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex md:space-x-6 text-white text-sm font-medium absolute md:static bg-[#E31837]/80 md:bg-transparent top-14 right-4 md:right-auto p-4 md:p-0 rounded-md md:rounded-none`}
        >
          <li className="mb-2 md:mb-0">
            <Link to="/" className="hover:text-[#FFD600] block md:inline">
              Home
            </Link>
          </li>
          <li className="mb-2 md:mb-0">
            <Link
              to="/pricing"
              className="hover:text-[#FFD600] block md:inline"
            >
              Pricing
            </Link>
          </li>
          <li className="mb-2 md:mb-0">
            <Link
              to="/resources"
              className="hover:text-[#FFD600] block md:inline"
            >
              Resources
            </Link>
          </li>
          {!user ? (
            <>
              <li className="mb-2 md:mb-0">
                <Link
                  to="/login"
                  className="hover:text-[#FFD600] block md:inline"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f] transition block md:inline"
                >
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <li>
              <button
                onClick={handleLogout}
                className="bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f] transition block md:inline"
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
