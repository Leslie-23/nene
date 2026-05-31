// components/BrandShowcase.jsx - New component for brand story
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Crown, Sparkles, Heart } from "lucide-react";
import { storeImages } from "../utils/images";
import CatalogImage from "./CatalogImage";

const BrandShowcase = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <CatalogImage
              src={storeImages.catalogAccessories}
              position="100% 100%"
              alt="Hair styling studio and premium wig care"
              className="rounded-xl shadow-2xl w-full aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#D8B15B] text-white p-6 rounded-xl shadow-2xl">
              <Crown size={40} />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-[#D8B15B]">
              <Sparkles size={20} />
              <span className="font-semibold uppercase tracking-wide">
                Our Story
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E]">
              Redefining <span className="text-[#D8B15B]">Beauty</span>{" "}
              Standards
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Founded with a passion for empowering women through beauty,
              NeneCollectionz brings you premium hair products that combine
              luxury, quality, and authenticity.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#F6F0EA] rounded-full flex items-center justify-center">
                  <Heart className="text-[#E7A8C8]" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0E0E0E]">
                    Crafted with Love
                  </h4>
                  <p className="text-gray-600">
                    Every product is carefully selected and tested
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#F6F0EA] rounded-full flex items-center justify-center">
                  <Crown className="text-[#D8B15B]" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#0E0E0E]">
                    Premium Quality
                  </h4>
                  <p className="text-gray-600">
                    Only the finest materials and craftsmanship
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex bg-[#0E0E0E] hover:bg-[#D8B15B] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
