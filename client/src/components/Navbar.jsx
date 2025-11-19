// components/Navbar.jsx - Premium navigation with mobile menu
import React, { useState } from "react";
import { Menu, X, ShoppingBag, Search, User, Heart } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState(3);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Wigs", href: "/wigs" },
    { name: "Hair Care", href: "/hair-care" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl font-bold text-[#0E0E0E] tracking-tight">
              Nene<span className="text-[#D8B15B]">Collectionz</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#0E0E0E] hover:text-[#D8B15B] px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-[#0E0E0E] hover:text-[#D8B15B] transition-colors">
              <Search size={20} />
            </button>
            <button className="text-[#0E0E0E] hover:text-[#D8B15B] transition-colors">
              <User size={20} />
            </button>
            <button className="text-[#0E0E0E] hover:text-[#D8B15B] transition-colors">
              <Heart size={20} />
            </button>
            <button className="relative text-[#0E0E0E] hover:text-[#D8B15B] transition-colors">
              <ShoppingBag size={20} />
              {cartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#E7A8C8] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <button className="text-[#0E0E0E]">
              <ShoppingBag size={20} />
            </button>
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
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#0E0E0E] hover:text-[#D8B15B] block px-3 py-2 text-base font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
