import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Grid, List, Sparkles, Droplets, Shield, Heart } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, sortProducts } from "../utils/products";

const HairCare = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    category: "all",
    hairType: "all",
    concern: "all",
  });

  const hairCareProducts = useMemo(
    () => products.filter((product) => product.category === "hair-care"),
    []
  );

  const filteredProducts = useMemo(() => {
    const filtered = hairCareProducts.filter(
      (product) =>
        (filters.category === "all" || product.categoryLabel === filters.category) &&
        (filters.hairType === "all" || product.hairType === filters.hairType) &&
        (filters.concern === "all" || product.concern === filters.concern)
    );

    return sortProducts(filtered, sortBy);
  }, [filters, hairCareProducts, sortBy]);

  const categories = [
    { id: "all", name: "All Categories", count: hairCareProducts.length },
    { id: "Treatment", name: "Treatments", count: hairCareProducts.filter((p) => p.categoryLabel === "Treatment").length },
    { id: "Cleansing", name: "Cleansing", count: hairCareProducts.filter((p) => p.categoryLabel === "Cleansing").length },
    { id: "Styling", name: "Styling", count: hairCareProducts.filter((p) => p.categoryLabel === "Styling").length },
  ];

  const hairTypes = [
    { id: "all", name: "All Hair Types" },
    { id: "dry", name: "Dry Hair" },
    { id: "damaged", name: "Damaged Hair" },
  ];

  const concerns = [
    { id: "all", name: "All Concerns" },
    { id: "growth", name: "Hair Growth" },
    { id: "moisture", name: "Moisture" },
    { id: "repair", name: "Repair" },
    { id: "scalp-health", name: "Scalp Health" },
  ];

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <main className="min-h-screen bg-white">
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
              Premium care products for healthier routines, stronger strands, and polished styling.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Sparkles, title: "Premium Formulas", body: "Luxury Ingredients" },
              { icon: Droplets, title: "Hydration", body: "Deep Moisture" },
              { icon: Shield, title: "Protection", body: "Heat & Color Safe" },
              { icon: Heart, title: "Natural", body: "Clean Ingredients" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex flex-col items-center gap-3">
                {React.createElement(Icon, { className: "text-[#D8B15B]", size: 32 })}
                <div>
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
            <div className="text-gray-600">
              Showing <span className="font-semibold text-[#0E0E0E]">{filteredProducts.length}</span> of{" "}
              <span className="font-semibold text-[#0E0E0E]">{hairCareProducts.length}</span> products
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                ["category", categories],
                ["hairType", hairTypes],
                ["concern", concerns],
              ].map(([key, options]) => (
                <select
                  key={key}
                  value={filters[key]}
                  onChange={(event) => updateFilter(key, event.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
                >
                  {options.map((option) => (
                    <option key={`${key}-${option.id}-${option.name}`} value={option.id}>
                      {option.name}
                      {option.count ? ` (${option.count})` : ""}
                    </option>
                  ))}
                </select>
              ))}
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-gray-600 mr-2">View:</span>
              {[["grid", Grid], ["list", List]].map(([mode, Icon]) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`p-2 rounded-lg ${
                    viewMode === mode ? "bg-[#D8B15B] text-white" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {React.createElement(Icon, { size: 20 })}
                </button>
              ))}
            </div>
          </div>

          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                : "space-y-6"
            }
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <ProductCard product={product} viewMode={viewMode} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default HairCare;
