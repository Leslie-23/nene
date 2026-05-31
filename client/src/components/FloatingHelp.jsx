// components/FloatingHelp.jsx - Floating action buttons
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Phone, Star, X, Mail } from "lucide-react";

const FloatingHelp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const helpOptions = [
    {
      icon: <MessageCircle size={20} />,
      label: "Chat with us",
      description: "We're online!",
      color: "bg-[#3BB273]",
      href: "https://wa.me/1234567890",
    },
    {
      icon: <Phone size={20} />,
      label: "Call us",
      description: "+1 (555) 123-4567",
      color: "bg-[#D8B15B]",
      href: "tel:+15551234567",
    },
    {
      icon: <Mail size={20} />,
      label: "Email us",
      description: "24h response",
      color: "bg-[#E7A8C8]",
      href: "mailto:help@nenecollectionz.com",
    },
    {
      icon: <Star size={20} />,
      label: "Best Sellers",
      description: "Top products",
      color: "bg-[#0E0E0E]",
      href: "/shop",
      internal: true,
    },
  ];

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close help menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-[#0E0E0E]/20 backdrop-blur-sm transition-opacity"
        />
      )}

      <div className="fixed bottom-6 right-6 z-50">
      {/* Main Help Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-[#0E0E0E] rotate-90" : "bg-[#D8B15B]"
        }`}
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
      </button>

      {/* Help Options */}
      <div
        className={`absolute bottom-16 right-0 space-y-3 transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {helpOptions.map((option, index) =>
          option.internal ? (
            <Link
              key={index}
              to={option.href}
              className="flex items-center gap-3 bg-white rounded-xl shadow-2xl px-6 py-3 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div
                className={`w-10 h-10 rounded-full px-4 flex items-center justify-center ${option.color}`}
              >
                <div className="text-white">{option.icon}</div>
              </div>
              <div className="pr-4">
                <div className="font-semibold text-sm text-[#0E0E0E] group-hover:text-[#D8B15B] transition-colors">
                  {option.label}
                </div>
                <div className="text-xs px-4 text-gray-500 whitespace-nowrap">
                  {option.description}
                </div>
              </div>
            </Link>
          ) : (
            <a
              key={index}
              href={option.href}
              className="flex items-center gap-3 bg-white rounded-xl shadow-2xl px-6 py-3 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div
                className={`w-10 h-10 rounded-full px-4 flex items-center justify-center ${option.color}`}
              >
                <div className="text-white">{option.icon}</div>
              </div>
              <div className="pr-4">
                <div className="font-semibold text-sm text-[#0E0E0E] group-hover:text-[#D8B15B] transition-colors">
                  {option.label}
                </div>
                <div className="text-xs px-4 text-gray-500 whitespace-nowrap">
                  {option.description}
                </div>
              </div>
            </a>
          )
        )}
      </div>
      </div>
    </>
  );
};

export default FloatingHelp;
