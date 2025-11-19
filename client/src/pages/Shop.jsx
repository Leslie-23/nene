// pages/Shop.jsx - Complete shop page with advanced filtering
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, Grid, List, X, Star, Zap, Truck, Shield } from "lucide-react";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: "all",
    priceRange: "all",
    rating: "all",
    hairType: "all",
    onSale: false,
    inStock: false,
  });

  const products = [
    {
      id: 1,
      name: "Silky Straight Brazilian Hair Wig",
      price: "$249.99",
      originalPrice: "$299.99",
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 127,
      category: "wigs",
      hairType: "brazilian",
      isNew: true,
      isBestseller: true,
      isOnSale: true,
      colors: ["#000000", "#4A3520", "#8B7355", "#C4A484"],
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
      category: "wigs",
      hairType: "peruvian",
      isBestseller: true,
      isOnSale: true,
      colors: ["#000000", "#3D2B1F", "#654321", "#8B4513"],
      stock: 12,
      features: ["Lace Front", "Pre-plucked", "Bleached Knots"],
    },
    {
      id: 3,
      name: "Luxury Hair Growth Serum",
      price: "$49.99",
      originalPrice: "$59.99",
      image:
        "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 234,
      category: "hair-care",
      hairType: "all",
      isNew: true,
      isBestseller: true,
      isOnSale: true,
      colors: ["#8B7355"],
      stock: 15,
      features: ["Promotes Growth", "Reduces Breakage", "Strengthens Roots"],
    },
    {
      id: 4,
      name: "Hydrating Shampoo & Conditioner Set",
      price: "$39.99",
      image:
        "https://images.unsplash.com/photo-1560743173-567a3b5658b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 189,
      category: "hair-care",
      hairType: "dry",
      isBestseller: true,
      colors: ["#4A3520"],
      stock: 25,
      features: ["Deep Hydration", "Sulfate Free", "Color Safe"],
    },
    {
      id: 5,
      name: "Professional Hair Dryer",
      price: "$89.99",
      originalPrice: "$119.99",
      image:
        "https://images.unsplash.com/photo-1515377905703-c4788e51af15?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      reviews: 156,
      category: "accessories",
      hairType: "all",
      isOnSale: true,
      colors: ["#FFFFFF", "#000000"],
      stock: 18,
      features: ["Ionic Technology", "3 Heat Settings", "Cool Shot"],
    },
    {
      id: 6,
      name: "Ceramic Flat Iron",
      price: "$79.99",
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.5,
      reviews: 203,
      category: "accessories",
      hairType: "all",
      colors: ["#000000", "#FF6B6B"],
      stock: 22,
      features: ["Ceramic Plates", "Adjustable Temp", "Fast Heat Up"],
    },
    {
      id: 7,
      name: "Body Wave Luxury Bundle",
      price: "$199.99",
      originalPrice: "$249.99",
      image:
        "https://images.unsplash.com/photo-1558769132-cb25c5d1bd5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 156,
      category: "bundles",
      hairType: "brazilian",
      isOnSale: true,
      colors: ["#000000", "#3E2723", "#5D4037"],
      stock: 6,
      features: ["Body Wave Pattern", "Silky Smooth", "Versatile Styling"],
    },
    {
      id: 8,
      name: "Deep Wave Human Hair Bundle",
      price: "$229.99",
      image:
        "https://images.unsplash.com/photo-1588248242338-84b8d9318afc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 98,
      category: "bundles",
      hairType: "malaysian",
      isNew: true,
      colors: ["#000000", "#2F1B0C", "#5D4037"],
      stock: 14,
      features: ["Natural Wave", "Soft Texture", "Minimal Shedding"],
    },
    {
      id: 9,
      name: "Repair & Restore Hair Mask",
      price: "$34.99",
      originalPrice: "$44.99",
      image:
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.9,
      reviews: 156,
      category: "hair-care",
      hairType: "damaged",
      isOnSale: true,
      colors: ["#C4A484"],
      stock: 18,
      features: ["Intensive Repair", "Protein Treatment", "Heat Protection"],
    },
    {
      id: 10,
      name: "Scalp Care Treatment Oil",
      price: "$42.99",
      image:
        "https://images.unsplash.com/photo-1590439471364-0ea7d1a56466?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.6,
      reviews: 87,
      category: "hair-care",
      hairType: "all",
      isNew: true,
      colors: ["#8B7355"],
      stock: 12,
      features: ["Soothes Scalp", "Reduces Itchiness", "Promotes Circulation"],
    },
    {
      id: 11,
      name: "Kinky Curly U-Part Wig",
      price: "$269.99",
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.8,
      reviews: 94,
      category: "wigs",
      hairType: "peruvian",
      isNew: true,
      colors: ["#000000", "#2C1810", "#4A3520"],
      stock: 10,
      features: ["U-Part Design", "Natural Look", "Easy Installation"],
    },
    {
      id: 12,
      name: "Hair Care Travel Kit",
      price: "$59.99",
      originalPrice: "$79.99",
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      rating: 4.7,
      reviews: 67,
      category: "accessories",
      hairType: "all",
      isOnSale: true,
      colors: ["#F6F0EA", "#D8B15B"],
      stock: 30,
      features: ["Travel Size", "Complete Routine", "Luxury Case"],
    },
  ];

  const categories = [
    { id: "all", name: "All Products", count: products.length },
    {
      id: "wigs",
      name: "Human Hair Wigs",
      count: products.filter((p) => p.category === "wigs").length,
    },
    {
      id: "hair-care",
      name: "Hair Care",
      count: products.filter((p) => p.category === "hair-care").length,
    },
    {
      id: "accessories",
      name: "Accessories",
      count: products.filter((p) => p.category === "accessories").length,
    },
    {
      id: "bundles",
      name: "Bundles",
      count: products.filter((p) => p.category === "bundles").length,
    },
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

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Price range filter
    if (filters.priceRange !== "all") {
      filtered = filtered.filter((product) => {
        const price = parseFloat(product.price.replace("$", ""));
        switch (filters.priceRange) {
          case "under-50":
            return price < 50;
          case "50-100":
            return price >= 50 && price <= 100;
          case "100-200":
            return price >= 100 && price <= 200;
          case "over-200":
            return price > 200;
          default:
            return true;
        }
      });
    }

    // Rating filter
    if (filters.rating !== "all") {
      const minRating = parseFloat(filters.rating);
      filtered = filtered.filter((product) => product.rating >= minRating);
    }

    // Hair type filter
    if (filters.hairType !== "all") {
      filtered = filtered.filter(
        (product) => product.hairType === filters.hairType
      );
    }

    // On sale filter
    if (filters.onSale) {
      filtered = filtered.filter((product) => product.isOnSale);
    }

    // In stock filter
    if (filters.inStock) {
      filtered = filtered.filter((product) => product.stock > 0);
    }

    // Sort products
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "price-low":
        filtered.sort(
          (a, b) =>
            parseFloat(a.price.replace("$", "")) -
            parseFloat(b.price.replace("$", ""))
        );
        break;
      case "price-high":
        filtered.sort(
          (a, b) =>
            parseFloat(b.price.replace("$", "")) -
            parseFloat(a.price.replace("$", ""))
        );
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "bestseller":
        filtered.sort(
          (a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)
        );
        break;
      default: // featured
        filtered.sort(
          (a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)
        );
    }

    return filtered;
  }, [products, filters, sortBy]);

  const handleQuickView = (product) => {
    console.log("Quick view:", product);
  };

  const handleAddToCart = (product) => {
    console.log("Add to cart:", product);
  };

  const handleAddToWishlist = (product, isWishlisted) => {
    console.log("Wishlist:", product, isWishlisted);
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      priceRange: "all",
      rating: "all",
      hairType: "all",
      onSale: false,
      inStock: false,
    });
  };

  const activeFilterCount = Object.values(filters).filter(
    (value) => value !== "all" && value !== false
  ).length;

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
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
              for perfection and designed for confidence.
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 text-center">
              <div>
                <div className="text-2xl font-bold text-[#D8B15B]">
                  {products.length}+
                </div>
                <div className="text-gray-600">Premium Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#D8B15B]">4.8★</div>
                <div className="text-gray-600">Average Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#D8B15B]">100%</div>
                <div className="text-gray-600">Quality Guarantee</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-white border-y border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <Zap className="text-[#D8B15B]" size={28} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">
                  Premium Quality
                </h3>
                <p className="text-gray-600 text-sm">
                  100% Human Hair & Natural Ingredients
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Truck className="text-[#D8B15B]" size={28} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On Orders Over $150</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4">
              <Shield className="text-[#D8B15B]" size={28} />
              <div className="text-left">
                <h3 className="font-semibold text-[#0E0E0E]">
                  Quality Guarantee
                </h3>
                <p className="text-gray-600 text-sm">30-Day Return Policy</p>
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
            {/* Results Count & Active Filters */}
            <div className="flex items-center gap-4">
              <div className="text-gray-600">
                Showing{" "}
                <span className="font-semibold text-[#0E0E0E]">
                  {filteredProducts.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#0E0E0E]">
                  {products.length}
                </span>{" "}
                products
              </div>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 text-sm text-[#D8B15B] hover:text-[#c9a049] transition-colors"
                >
                  <X size={16} />
                  Clear filters ({activeFilterCount})
                </button>
              )}
            </div>

            {/* Filters & Sort */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-[#0E0E0E] hover:bg-[#2D2D2D] text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Filter size={20} />
                Filters
                {activeFilterCount > 0 && (
                  <span className="bg-[#D8B15B] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="bestseller">Bestseller</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              {/* View Mode */}
              <div className="flex items-center gap-2">
                <span className="text-gray-600 mr-2">View:</span>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-[#D8B15B] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Grid size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-[#D8B15B] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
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
                  {/* Category Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0E0E0E] mb-3">
                      Category
                    </label>
                    <select
                      value={filters.category}
                      onChange={(e) =>
                        setFilters({ ...filters, category: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name} ({cat.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0E0E0E] mb-3">
                      Price Range
                    </label>
                    <select
                      value={filters.priceRange}
                      onChange={(e) =>
                        setFilters({ ...filters, priceRange: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
                    >
                      {priceRanges.map((range) => (
                        <option key={range.id} value={range.id}>
                          {range.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Rating Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0E0E0E] mb-3">
                      Minimum Rating
                    </label>
                    <select
                      value={filters.rating}
                      onChange={(e) =>
                        setFilters({ ...filters, rating: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
                    >
                      {ratings.map((rating) => (
                        <option key={rating.id} value={rating.id}>
                          {rating.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Hair Type Filter */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0E0E0E] mb-3">
                      Hair Type
                    </label>
                    <select
                      value={filters.hairType}
                      onChange={(e) =>
                        setFilters({ ...filters, hairType: e.target.value })
                      }
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
                    >
                      {hairTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Checkbox Filters */}
                  <div className="md:col-span-2 lg:col-span-4">
                    <div className="flex flex-wrap gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.onSale}
                          onChange={(e) =>
                            setFilters({ ...filters, onSale: e.target.checked })
                          }
                          className="w-4 h-4 text-[#D8B15B] focus:ring-[#D8B15B] border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-[#0E0E0E]">
                          On Sale
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.inStock}
                          onChange={(e) =>
                            setFilters({
                              ...filters,
                              inStock: e.target.checked,
                            })
                          }
                          className="w-4 h-4 text-[#D8B15B] focus:ring-[#D8B15B] border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-[#0E0E0E]">
                          In Stock Only
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewMode}-${filteredProducts.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`${
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                  : "space-y-6"
              }`}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Filter size={40} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-600 mb-4">
                No products found
              </h3>
              <p className="text-gray-500 mb-8">
                Try adjusting your filters to see more products
              </p>
              <button
                onClick={clearFilters}
                className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <div className="text-center mt-16">
              <button className="border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Load More Products
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Shop;
