import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/useAuth";

function PosNavbar() {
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

  const navLinks = [
    { path: "/dashboard", label: "Dashboard" },
    ...(user?.role === "CASHIER" || user?.role === "ADMIN"
      ? [{ path: "/pos", label: "POS" }]
      : []),
    ...(user?.role === "CHEF" || user?.role === "ADMIN"
      ? [{ path: "/kds", label: "KDS" }]
      : []),
    ...(user?.role === "DELIVERY" || user?.role === "ADMIN"
      ? [{ path: "/delivery", label: "Delivery" }]
      : []),
    ...(user?.role === "ADMIN"
      ? [
          { path: "/inventory", label: "Inventory" },
          { path: "/reports", label: "Reports" },
          { path: "/customers", label: "Customers" },
          { path: "/settings", label: "Settings" },
        ]
      : []),
  ];

  return (
    <nav
      className={`fixed w-[70%] left-1/2 transform -translate-x-1/2 z-50 rounded-2xl transition-all duration-300 ${
        scrolled ? "bg-[#E31837] h-14" : "bg-[#E31837]/30 h-20"
      } top-1`}
      style={{ backdropFilter: "blur(5px)" }}
    >
      <div className="container mx-auto flex justify-between items-center px-6 h-full">
        <Link to="/dashboard">
          <img
            src="/images/logo.png"
            alt="Bagara Box 220"
            style={{ width: "50px" }}
            className="transition-all duration-300"
          />
        </Link>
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
        <ul
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex md:space-x-6 text-white text-sm font-medium absolute md:static bg-[#E31837]/80 md:bg-transparent top-14 right-4 md:right-auto p-4 md:p-0 rounded-md md:rounded-none`}
        >
          {navLinks.map((link) => (
            <li key={link.path} className="mb-2 md:mb-0">
              <Link
                to={link.path}
                className="hover:text-[#FFD600] block md:inline"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <button
              onClick={handleLogout}
              className="bg-[#f4712f] text-white px-4 py-2 rounded-full hover:bg-[#FFD600] hover:text-[#f4712f] transition block md:inline"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default PosNavbar;
