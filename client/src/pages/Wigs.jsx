// pages/Wigs.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Filter,
  Grid,
  List,
  ChevronDown,
  Zap,
  Shield,
  Truck,
} from "lucide-react";
import ProductCard from "../components/ProductCard";

const Wigs = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    hairType: "all",
    length: "all",
    texture: "all",
    priceRange: "all",
    color: "all",
  });

  const wigs = [
    {
      id: 1,
      name: "Silky Straight Brazilian Hair Wig",
      price: "$249.99",
      originalPrice: "$299.99",
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 127,
      category: "Human Hair Wigs",
      hairType: "brazilian",
      length: '16"',
      texture: "straight",
      color: "jet-black",
      isNew: true,
      isBestseller: true,
      isOnSale: true,
      colors: ["#000000", "#4A3520", "#8B7355"],
      stock: 8,
      features: ["100% Human Hair", "Double Wefted", "Tangle Free"],
    },
    {
      id: 2,
      name: "Curly Goddess Lace Front Wig",
      price: "$279.99",
      originalPrice: "$329.99",
      image:
        "https://images.unsplash.com/photo-1559622214-f8a9850965bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 89,
      category: "Lace Front Wigs",
      hairType: "peruvian",
      length: '18"',
      texture: "curly",
      color: "dark-brown",
      isBestseller: true,
      isOnSale: true,
      colors: ["#000000", "#3D2B1F", "#654321"],
      stock: 12,
      features: ["Lace Front", "Pre-plucked", "Bleached Knots"],
    },
    {
      id: 3,
      name: "Deep Wave Human Hair Wig",
      price: "$229.99",
      image:
        "https://images.unsplash.com/photo-1588248242338-84b8d9318afc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 203,
      category: "Human Hair Wigs",
      hairType: "malaysian",
      length: '14"',
      texture: "wave",
      color: "medium-brown",
      isNew: true,
      colors: ["#000000", "#2F1B0C", "#5D4037"],
      stock: 15,
      features: ["Natural Wave", "Soft Texture", "Minimal Shedding"],
    },
    {
      id: 4,
      name: "Body Wave Luxury Wig",
      price: "$199.99",
      originalPrice: "$249.99",
      image:
        "https://images.unsplash.com/photo-1558769132-cb25c5d1bd5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 156,
      category: "Human Hair Wigs",
      hairType: "brazilian",
      length: '20"',
      texture: "body-wave",
      color: "light-brown",
      isOnSale: true,
      colors: ["#000000", "#3E2723", "#5D4037"],
      stock: 6,
      features: ["Body Wave Pattern", "Silky Smooth", "Versatile Styling"],
    },
    {
      id: 5,
      name: "Kinky Curly U-Part Wig",
      price: "$269.99",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 94,
      category: "U-Part Wigs",
      hairType: "peruvian",
      length: '22"',
      texture: "kinky-curly",
      color: "jet-black",
      isNew: true,
      colors: ["#000000", "#2C1810", "#4A3520"],
      stock: 10,
      features: ["U-Part Design", "Natural Look", "Easy Installation"],
    },
    {
      id: 6,
      name: "Straight Bob Lace Front Wig",
      price: "$189.99",
      originalPrice: "$229.99",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      reviews: 78,
      category: "Lace Front Wigs",
      hairType: "malaysian",
      length: '12"',
      texture: "straight",
      color: "off-black",
      isOnSale: true,
      colors: ["#000000", "#1B1B1B", "#2D2D2D"],
      stock: 20,
      features: ["Bob Length", "Lace Front", "Lightweight"],
    },
  ];

  const hairTypes = [
    { id: "all", name: "All Hair Types", count: wigs.length },
    {
      id: "brazilian",
      name: "Brazilian",
      count: wigs.filter((w) => w.hairType === "brazilian").length,
    },
    {
      id: "peruvian",
      name: "Peruvian",
      count: wigs.filter((w) => w.hairType === "peruvian").length,
    },
    {
      id: "malaysian",
      name: "Malaysian",
      count: wigs.filter((w) => w.hairType === "malaysian").length,
    },
  ];

  const lengths = [
    { id: "all", name: "All Lengths" },
    { id: '12"', name: '12"' },
    { id: '14"', name: '14"' },
    { id: '16"', name: '16"' },
    { id: '18"', name: '18"' },
    { id: '20"', name: '20"' },
    { id: '22"', name: '22"' },
  ];

  const textures = [
    { id: "all", name: "All Textures" },
    { id: "straight", name: "Straight" },
    { id: "wave", name: "Wave" },
    { id: "body-wave", name: "Body Wave" },
    { id: "curly", name: "Curly" },
    { id: "kinky-curly", name: "Kinky Curly" },
  ];

  const priceRanges = [
    { id: "all", name: "All Prices" },
    { id: "under-200", name: "Under $200" },
    { id: "200-250", name: "$200 - $250" },
    { id: "250-300", name: "$250 - $300" },
    { id: "over-300", name: "Over $300" },
  ];

  const handleQuickView = (product) => {
    console.log("Quick view:", product);
    // Implement quick view modal
  };

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
    // Implement add to cart logic
  };

  const handleAddToWishlist = (product, isWishlisted) => {
    console.log("Wishlist:", product, isWishlisted);
    // Implement wishlist logic
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#0E0E0E] to-[#2D2D2D] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Premium <span className="text-[#D8B15B]">Wigs</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our exclusive collection of luxury human hair wigs,
              crafted for perfection and designed for confidence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-[#F6F0EA] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <Zap className="text-[#D8B15B]" size={32} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">
                  Premium Quality
                </h3>
                <p className="text-gray-600 text-sm">100% Human Hair</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Shield className="text-[#D8B15B]" size={32} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">
                  Quality Guarantee
                </h3>
                <p className="text-gray-600 text-sm">30-Day Return</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Truck className="text-[#D8B15B]" size={32} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On Orders Over $150</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
            {/* Results Count */}
            <div className="text-gray-600">
              Showing{" "}
              <span className="font-semibold text-[#0E0E0E]">
                {wigs.length}
              </span>{" "}
              products
            </div>

            {/* Filters & Sort */}
            <div className="flex flex-wrap gap-4">
              {/* Hair Type */}
              <select
                value={filters.hairType}
                onChange={(e) =>
                  setFilters({ ...filters, hairType: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
              >
                {hairTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name} ({type.count})
                  </option>
                ))}
              </select>

              {/* Length */}
              <select
                value={filters.length}
                onChange={(e) =>
                  setFilters({ ...filters, length: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                {lengths.map((length) => (
                  <option key={length.id} value={length.id}>
                    {length.name}
                  </option>
                ))}
              </select>

              {/* Texture */}
              <select
                value={filters.texture}
                onChange={(e) =>
                  setFilters({ ...filters, texture: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                {textures.map((texture) => (
                  <option key={texture.id} value={texture.id}>
                    {texture.name}
                  </option>
                ))}
              </select>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="bestseller">Bestseller</option>
              </select>
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-2">
              <span className="text-gray-600 mr-2">View:</span>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg ${
                  viewMode === "grid"
                    ? "bg-[#D8B15B] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg ${
                  viewMode === "list"
                    ? "bg-[#D8B15B] text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div
            className={`${
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8"
                : "space-y-6"
            }`}
          >
            {wigs.map((wig, index) => (
              <motion.div
                key={wig.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard
                  product={wig}
                  viewMode={viewMode}
                  onQuickView={handleQuickView}
                  onAddToCart={handleAddToCart}
                  onAddToWishlist={handleAddToWishlist}
                />
              </motion.div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300">
              Load More Wigs
            </button>
          </div>
        </div>
      </section>

      {/* Wig Guide Section */}
      <section className="py-20 bg-[#F6F0EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
              Wig <span className="text-[#D8B15B]">Buying Guide</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Not sure which wig is right for you? Follow our expert guide to
              find your perfect match.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Choose Hair Type",
                description:
                  "Select between Brazilian, Peruvian, or Malaysian hair based on your desired texture and durability.",
              },
              {
                step: "02",
                title: "Pick Length",
                description:
                  "Consider your style preference and maintenance routine when choosing length.",
              },
              {
                step: "03",
                title: "Select Texture",
                description:
                  "From straight to kinky curly, choose a texture that matches your natural hair or desired look.",
              },
              {
                step: "04",
                title: "Find Your Color",
                description:
                  "Match your natural color or experiment with something new. We offer color matching services.",
              },
            ].map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="w-12 h-12 bg-[#D8B15B] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  {guide.step}
                </div>
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-3">
                  {guide.title}
                </h3>
                <p className="text-gray-600 text-sm">{guide.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Wigs;
