import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:px-8 md:py-5">
        
        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          className="text-2xl md:text-3xl font-extrabold text-blue-600 hover:text-blue-700 transition"
        >
          Jedan Tura
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/skills"
            className={({ isActive }) =>
              `font-medium transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Skills
          </NavLink>

          <NavLink
            to="/contact"
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Contact
          </NavLink>
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none p-2"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-6 pt-4 pb-6 flex flex-col gap-4 shadow-lg">
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-lg font-medium py-1 transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-lg font-medium py-1 transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/skills"
            onClick={closeMenu}
            className={({ isActive }) =>
              `text-lg font-medium py-1 transition ${
                isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Skills
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="bg-blue-600 text-white text-center py-2.5 rounded-full hover:bg-blue-700 transition mt-2 font-medium"
          >
            Contact
          </NavLink>
        </nav>
      )}
    </header>
  );
}