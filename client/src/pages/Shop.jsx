// pages/Shop.jsx - Complete shop page with filtering
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Grid, List, ChevronDown } from "lucide-react";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    category: "all",
    price: "all",
    rating: "all",
  });

  const products = [
    {
      id: 1,
      name: "Silky Straight Brazilian Hair",
      price: "$249.99",
      originalPrice: "$299.99",
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 127,
      category: "wigs",
      isNew: true,
      colors: ["#000000", "#4A3520", "#8B7355", "#C4A484"],
    },
    {
      id: 2,
      name: "Curly Goddess Wig",
      price: "$279.99",
      originalPrice: "$329.99",
      image:
        "https://images.unsplash.com/photo-1559622214-f8a9850965bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 89,
      category: "wigs",
      isNew: true,
      colors: ["#000000", "#3D2B1F", "#654321", "#8B4513"],
    },
    // Add more products...
  ];

  const categories = [
    { id: "all", name: "All Products", count: 48 },
    { id: "wigs", name: "Human Hair Wigs", count: 24 },
    { id: "care", name: "Hair Care", count: 12 },
    { id: "accessories", name: "Accessories", count: 8 },
    { id: "bundles", name: "Bundles", count: 4 },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#F6F0EA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0E0E0E] mb-4">
              Our <span className="text-[#D8B15B]">Collection</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our premium selection of luxury hair products and
              accessories
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-[#0E0E0E] text-white px-4 py-2 rounded-lg">
                <Filter size={20} />
                Filters
              </button>

              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                ))}
              </select>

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
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                : "space-y-6"
            }`}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard product={product} viewMode={viewMode} />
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
    </main>
  );
};

export default Shop;
