// components/Footer.jsx - Complete footer with links
import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Shop",
      links: [
        { label: "Human Hair Wigs", href: "/wigs" },
        { label: "Hair Care", href: "/hair-care" },
        { label: "Accessories", href: "/shop?category=accessories" },
        { label: "Bundles", href: "/shop?category=bundles" },
        { label: "New Arrivals", href: "/shop" },
        { label: "Sale", href: "/shop" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "Shipping Info", href: "/contact" },
        { label: "Returns", href: "/contact" },
        { label: "Size Guide", href: "/wigs" },
        { label: "Care Instructions", href: "/hair-care" },
        { label: "FAQ", href: "/contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Our Story", href: "/about" },
        { label: "Blog", href: "/hair-care" },
        { label: "Careers", href: "/contact" },
        { label: "Wholesale", href: "/contact" },
        { label: "Press", href: "/contact" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Instagram size={20} />, href: "#" },
    { icon: <Facebook size={20} />, href: "#" },
    { icon: <Twitter size={20} />, href: "#" },
    { icon: <Youtube size={20} />, href: "#" },
  ];

  return (
    <footer className="bg-[#0E0E0E] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              Nene<span className="text-[#D8B15B]">Collectionz</span>
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Premium hair and beauty products crafted for the modern woman.
              Experience luxury, quality, and elegance with every purchase.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={18} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={18} />
                <span>hello@nenecollectionz.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin size={18} />
                <span>Accra, Ghana</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D8B15B] transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-[#D8B15B] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} NeneCollectionz. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <Link to="/contact" className="hover:text-[#D8B15B] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/contact" className="hover:text-[#D8B15B] transition-colors">
                Terms of Service
              </Link>
              <Link to="/contact" className="hover:text-[#D8B15B] transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
