// components/Hero.jsx - Cinematic hero section with animations
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronDown, Sparkles } from "lucide-react";
import { storeImages } from "../utils/images";
import CatalogImage from "./CatalogImage";

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <CatalogImage
          src={storeImages.hero}
          position="100% 0%"
          alt="Luxury hair styling and wig collection"
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-[#D8B15B] font-semibold tracking-wider uppercase text-sm mb-4 block"
            >
              Premium Hair Collection
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Luxury Hair
              <br />
              <span className="text-[#D8B15B]">Redefined</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-xl md:text-2xl mb-8 text-gray-200 max-w-lg"
            >
              Experience premium quality wigs and hair products crafted for the
              modern woman.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/wigs"
                className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105"
              >
                Shop Wigs
                <ChevronRight className="ml-2" size={20} />
              </Link>

              <Link
                to="/hair-care"
                className="border-2 border-white text-white hover:bg-white hover:text-[#0E0E0E] px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-all duration-300"
              >
                <Sparkles className="mr-2" size={20} />
                Hair Care
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Scroll arrow Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white"
      >
        <ChevronDown className="animate-bounce" size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;
