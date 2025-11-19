// pages/HairCare.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Filter,
  Grid,
  List,
  ChevronDown,
  Sparkles,
  Droplets,
  Shield,
  Heart,
} from "lucide-react";
import ProductCard from "../components/ProductCard";

const HairCare = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    category: "all",
    hairType: "all",
    concern: "all",
    priceRange: "all",
  });

  const hairCareProducts = [
    {
      id: 1,
      name: "Luxury Hair Growth Serum",
      price: "$49.99",
      originalPrice: "$59.99",
      image:
        "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 234,
      category: "Treatment",
      hairType: "all",
      concern: "growth",
      isNew: true,
      isBestseller: true,
      isOnSale: true,
      colors: ["#8B7355"],
      stock: 15,
      features: ["Promotes Growth", "Reduces Breakage", "Strengthens Roots"],
      size: "2oz",
    },
    {
      id: 2,
      name: "Hydrating Shampoo & Conditioner Set",
      price: "$39.99",
      image:
        "https://images.unsplash.com/photo-1560743173-567a3b5658b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 189,
      category: "Cleansing",
      hairType: "dry",
      concern: "moisture",
      isBestseller: true,
      colors: ["#4A3520"],
      stock: 25,
      features: ["Deep Hydration", "Sulfate Free", "Color Safe"],
      size: "16oz each",
    },
    {
      id: 3,
      name: "Repair & Restore Hair Mask",
      price: "$34.99",
      originalPrice: "$44.99",
      image:
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 156,
      category: "Treatment",
      hairType: "damaged",
      concern: "repair",
      isOnSale: true,
      colors: ["#C4A484"],
      stock: 18,
      features: ["Intensive Repair", "Protein Treatment", "Heat Protection"],
      size: "8oz",
    },
    {
      id: 4,
      name: "Scalp Care Treatment Oil",
      price: "$42.99",
      image:
        "https://images.unsplash.com/photo-1590439471364-0ea7d1a56466?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      reviews: 98,
      category: "Treatment",
      hairType: "all",
      concern: "scalp-health",
      isNew: true,
      colors: ["#8B7355"],
      stock: 12,
      features: ["Soothes Scalp", "Reduces Itchiness", "Promotes Circulation"],
      size: "1.7oz",
    },
    {
      id: 5,
      name: "Color Protection Leave-In Conditioner",
      price: "$28.99",
      image:
        "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.5,
      reviews: 167,
      category: "Styling",
      hairType: "color-treated",
      concern: "color-protection",
      colors: ["#4A3520"],
      stock: 30,
      features: ["UV Protection", "Color Lock", "Heat Protection"],
      size: "8oz",
    },
    {
      id: 6,
      name: "Anti-Frizz Smoothing Serum",
      price: "$36.99",
      originalPrice: "$46.99",
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 143,
      category: "Styling",
      hairType: "curly",
      concern: "frizz-control",
      isOnSale: true,
      colors: ["#C4A484"],
      stock: 22,
      features: ["Frizz Control", "Shine Enhancement", "Lightweight"],
      size: "3.4oz",
    },
    {
      id: 7,
      name: "Clarifying Shampoo",
      price: "$24.99",
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.4,
      reviews: 87,
      category: "Cleansing",
      hairType: "oily",
      concern: "buildup",
      colors: ["#8B7355"],
      stock: 35,
      features: ["Deep Cleanse", "Removes Buildup", "Oil Control"],
      size: "12oz",
    },
    {
      id: 8,
      name: "Overnight Repair Treatment",
      price: "$54.99",
      image:
        "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 76,
      category: "Treatment",
      hairType: "all",
      concern: "overnight-repair",
      isNew: true,
      colors: ["#4A3520"],
      stock: 8,
      features: ["Overnight Action", "Intensive Repair", "Non-Greasy"],
      size: "4oz",
    },
  ];

  const categories = [
    { id: "all", name: "All Categories", count: hairCareProducts.length },
    {
      id: "Treatment",
      name: "Treatments",
      count: hairCareProducts.filter((p) => p.category === "Treatment").length,
    },
    {
      id: "Cleansing",
      name: "Cleansing",
      count: hairCareProducts.filter((p) => p.category === "Cleansing").length,
    },
    {
      id: "Styling",
      name: "Styling",
      count: hairCareProducts.filter((p) => p.category === "Styling").length,
    },
  ];

  const hairTypes = [
    { id: "all", name: "All Hair Types" },
    { id: "dry", name: "Dry Hair" },
    { id: "oily", name: "Oily Hair" },
    { id: "color-treated", name: "Color Treated" },
    { id: "damaged", name: "Damaged Hair" },
    { id: "curly", name: "Curly Hair" },
  ];

  const concerns = [
    { id: "all", name: "All Concerns" },
    { id: "growth", name: "Hair Growth" },
    { id: "moisture", name: "Moisture" },
    { id: "repair", name: "Repair" },
    { id: "scalp-health", name: "Scalp Health" },
    { id: "color-protection", name: "Color Protection" },
    { id: "frizz-control", name: "Frizz Control" },
    { id: "buildup", name: "Buildup Removal" },
  ];

  const handleQuickView = (product) => {
    console.log("Quick view:", product);
  };

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
  };

  const handleAddToWishlist = (product, isWishlisted) => {
    console.log("Wishlist:", product, isWishlisted);
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#F6F0EA] to-[#E8DFD3] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0E0E0E] mb-6">
              Hair <span className="text-[#D8B15B]">Care</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Nourish and protect your beautiful hair with our premium care
              products. Formulated for results, designed for luxury.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Sparkles className="text-[#D8B15B]" size={32} />
              <div>
                <h3 className="font-semibold text-[#0E0E0E]">
                  Premium Formulas
                </h3>
                <p className="text-gray-600 text-sm">Luxury Ingredients</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Droplets className="text-[#D8B15B]" size={32} />
              <div>
                <h3 className="font-semibold text-[#0E0E0E]">Hydration</h3>
                <p className="text-gray-600 text-sm">Deep Moisture</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Shield className="text-[#D8B15B]" size={32} />
              <div>
                <h3 className="font-semibold text-[#0E0E0E]">Protection</h3>
                <p className="text-gray-600 text-sm">Heat & Color Safe</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Heart className="text-[#D8B15B]" size={32} />
              <div>
                <h3 className="font-semibold text-[#0E0E0E]">Natural</h3>
                <p className="text-gray-600 text-sm">Clean Ingredients</p>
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
                {hairCareProducts.length}
              </span>{" "}
              products
            </div>

            {/* Filters & Sort */}
            <div className="flex flex-wrap gap-4">
              {/* Category */}
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                ))}
              </select>

              {/* Hair Type */}
              <select
                value={filters.hairType}
                onChange={(e) =>
                  setFilters({ ...filters, hairType: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                {hairTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>

              {/* Concern */}
              <select
                value={filters.concern}
                onChange={(e) =>
                  setFilters({ ...filters, concern: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                {concerns.map((concern) => (
                  <option key={concern.id} value={concern.id}>
                    {concern.name}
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
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                : "space-y-6"
            }`}
          >
            {hairCareProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard
                  product={product}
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
              Load More Products
            </button>
          </div>
        </div>
      </section>

      {/* Hair Care Routine Section */}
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
              Perfect Your{" "}
              <span className="text-[#D8B15B]">Hair Care Routine</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow our expert-recommended routine for healthy, beautiful hair
              that shines with vitality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "Cleanse",
                products: "Hydrating Shampoo",
                description:
                  "Gently cleanse without stripping natural oils. Focus on scalp massage for circulation.",
                frequency: "2-3 times weekly",
              },
              {
                step: "Condition",
                products: "Repair Conditioner",
                description:
                  "Focus on mid-lengths to ends. Leave for 3-5 minutes for deep penetration.",
                frequency: "Every wash",
              },
              {
                step: "Treat",
                products: "Weekly Hair Mask",
                description:
                  "Intensive treatment for repair and moisture. Use once weekly for best results.",
                frequency: "Once weekly",
              },
              {
                step: "Protect",
                products: "Leave-in & Serum",
                description:
                  "Daily protection from heat, UV rays, and environmental damage.",
                frequency: "Daily",
              },
            ].map((routine, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg"
              >
                <div className="w-12 h-12 bg-[#D8B15B] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                  {routine.step}
                </h3>
                <p className="text-[#D8B15B] font-semibold mb-3">
                  {routine.products}
                </p>
                <p className="text-gray-600 text-sm mb-3">
                  {routine.description}
                </p>
                <div className="bg-[#F6F0EA] rounded-lg p-2">
                  <p className="text-xs text-gray-600 font-semibold">
                    Frequency: {routine.frequency}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HairCare;
