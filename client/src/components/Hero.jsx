// components/Hero.jsx - Cinematic hero section with animations
import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronDown, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
          alt="Luxury hair model"
          className="w-full h-full object-cover"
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
              <button className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-all duration-300 transform hover:scale-105">
                Shop Collection
                <ChevronRight className="ml-2" size={20} />
              </button>

              <button className="border-2 border-white text-white hover:bg-white hover:text-[#0E0E0E] px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-all duration-300">
                <Play className="mr-2" size={20} />
                Watch Story
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex gap-8 mt-12"
            >
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-gray-300 text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-2xl font-bold">98%</div>
                <div className="text-gray-300 text-sm">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-2xl font-bold">5★</div>
                <div className="text-gray-300 text-sm">Rated Products</div>
              </div>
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
