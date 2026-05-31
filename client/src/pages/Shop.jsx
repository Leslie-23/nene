import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { Filter, Grid, List, X, Zap, Truck, Shield } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { parsePrice, products, sortProducts } from "../utils/products";

const baseFilters = {
  category: "all",
  priceRange: "all",
  rating: "all",
  hairType: "all",
  onSale: false,
  inStock: false,
};

const Shop = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [filters, setFilters] = useState({
    ...baseFilters,
    category: initialCategory || baseFilters.category,
  });

  const categories = [
    { id: "all", name: "All Products", count: products.length },
    { id: "wigs", name: "Human Hair Wigs", count: products.filter((p) => p.category === "wigs").length },
    { id: "hair-care", name: "Hair Care", count: products.filter((p) => p.category === "hair-care").length },
    { id: "accessories", name: "Accessories", count: products.filter((p) => p.category === "accessories").length },
    { id: "bundles", name: "Bundles", count: products.filter((p) => p.category === "bundles").length },
  ];

  const priceRanges = [
    { id: "all", name: "All Prices" },
    { id: "under-50", name: "Under $50" },
    { id: "50-100", name: "$50 - $100" },
    { id: "100-200", name: "$100 - $200" },
    { id: "over-200", name: "Over $200" },
  ];

  const ratings = [
    { id: "all", name: "All Ratings" },
    { id: "4.5", name: "4.5+ Stars" },
    { id: "4.0", name: "4.0+ Stars" },
    { id: "3.5", name: "3.5+ Stars" },
  ];

  const hairTypes = [
    { id: "all", name: "All Hair Types" },
    { id: "brazilian", name: "Brazilian" },
    { id: "peruvian", name: "Peruvian" },
    { id: "malaysian", name: "Malaysian" },
    { id: "dry", name: "Dry Hair" },
    { id: "damaged", name: "Damaged Hair" },
  ];

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const price = parsePrice(product.price);
      const matchesPrice =
        filters.priceRange === "all" ||
        (filters.priceRange === "under-50" && price < 50) ||
        (filters.priceRange === "50-100" && price >= 50 && price <= 100) ||
        (filters.priceRange === "100-200" && price >= 100 && price <= 200) ||
        (filters.priceRange === "over-200" && price > 200);

      return (
        (filters.category === "all" || product.category === filters.category) &&
        matchesPrice &&
        (filters.rating === "all" || product.rating >= Number(filters.rating)) &&
        (filters.hairType === "all" || product.hairType === filters.hairType) &&
        (!filters.onSale || product.isOnSale) &&
        (!filters.inStock || product.stock > 0)
      );
    });

    return sortProducts(filtered, sortBy);
  }, [filters, sortBy]);

  const activeFilterCount = Object.values(filters).filter(
    (value) => value !== "all" && value !== false
  ).length;

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-[#F6F0EA] via-white to-[#F6F0EA] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0E0E0E] mb-4">
              Luxury <span className="text-[#D8B15B]">Collection</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Discover our premium selection of luxury hair products, crafted
              for polish, confidence, and everyday wear.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white border-y border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Zap, title: "Premium Quality", body: "Human hair and salon-grade care" },
              { icon: Truck, title: "Free Shipping", body: "On orders over GH₵1,500" },
              { icon: Shield, title: "Quality Guarantee", body: "30-day return policy" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex items-center justify-center gap-4">
                {React.createElement(Icon, { className: "text-[#D8B15B]", size: 28 })}
                <div className="text-left">
                  <h3 className="font-semibold text-[#0E0E0E]">{title}</h3>
                  <p className="text-gray-600 text-sm">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <div className="text-gray-600">
                Showing <span className="font-semibold text-[#0E0E0E]">{filteredProducts.length}</span> of{" "}
                <span className="font-semibold text-[#0E0E0E]">{products.length}</span> products
              </div>
              {activeFilterCount > 0 && (
                <button
                  onClick={() => setFilters(baseFilters)}
                  className="flex items-center gap-1 text-sm text-[#D8B15B] hover:text-[#c9a049] transition-colors"
                >
                  <X size={16} />
                  Clear filters ({activeFilterCount})
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-[#0E0E0E] hover:bg-[#2D2D2D] text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Filter size={20} />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="bestseller">Bestseller</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <div className="flex items-center gap-2">
                <span className="text-gray-600 mr-2">View:</span>
                {[["grid", Grid], ["list", List]].map(([mode, Icon]) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === mode
                        ? "bg-[#D8B15B] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {React.createElement(Icon, { size: 20 })}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-[#F6F0EA] rounded-2xl p-6 mb-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    ["category", "Category", categories],
                    ["priceRange", "Price Range", priceRanges],
                    ["rating", "Minimum Rating", ratings],
                    ["hairType", "Hair Type", hairTypes],
                  ].map(([key, label, options]) => (
                    <div key={key}>
                      <label className="block text-sm font-semibold text-[#0E0E0E] mb-3">
                        {label}
                      </label>
                      <select
                        value={filters[key]}
                        onChange={(event) => updateFilter(key, event.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
                      >
                        {options.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.name}
                            {option.count ? ` (${option.count})` : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-6 mt-6">
                  {[
                    ["onSale", "On Sale"],
                    ["inStock", "In Stock"],
                  ].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters[key]}
                        onChange={(event) => updateFilter(key, event.target.checked)}
                        className="w-4 h-4 accent-[#D8B15B]"
                      />
                      <span className="font-semibold text-[#0E0E0E]">{label}</span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                : "space-y-6"
            }
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <ProductCard product={product} viewMode={viewMode} />
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold text-[#0E0E0E] mb-2">No products found</h2>
              <p className="text-gray-600 mb-6">Adjust your filters to see more of the collection.</p>
              <button
                onClick={() => setFilters(baseFilters)}
                className="bg-[#0E0E0E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#D8B15B] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Shop;
