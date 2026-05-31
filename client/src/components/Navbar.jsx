// components/Navbar.jsx - Premium navigation with mobile menu
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "../context/useCart";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { itemCount } = useCart();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Wigs", href: "/wigs" },
    { name: "Shop", href: "/shop" },
    { name: "Hair Care", href: "/hair-care" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <h1 className="display-font text-3xl text-[#0E0E0E]">
              Nene<span className="text-[#D8B15B]">Collectionz</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? "text-[#D8B15B]" : "text-[#0E0E0E] hover:text-[#D8B15B]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative text-[#0E0E0E] hover:text-[#D8B15B] transition-colors"
              aria-label="View cart"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#E7A8C8] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link to="/cart" className="relative text-[#0E0E0E]" aria-label="View cart">
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#E7A8C8] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#0E0E0E] p-2"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#F6F0EA]">
          <div className="flex h-16 items-center justify-between px-5 border-b border-black/10">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <span className="display-font text-3xl text-[#0E0E0E]">
                Nene<span className="text-[#D8B15B]">Collectionz</span>
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-[#0E0E0E] p-2"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <div className="px-5 py-10 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `display-font block text-5xl leading-none ${
                    isActive ? "text-[#D8B15B]" : "text-[#0E0E0E] hover:text-[#D8B15B]"
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            <Link
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="mt-10 inline-flex items-center gap-3 bg-[#0E0E0E] text-white px-6 py-3 rounded-lg font-semibold"
            >
              <ShoppingBag size={18} />
              Cart ({itemCount})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
