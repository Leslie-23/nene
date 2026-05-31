import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Grid, List, Zap, Shield, Truck } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products, sortProducts } from "../utils/products";

const Wigs = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [filters, setFilters] = useState({
    hairType: "all",
    length: "all",
    texture: "all",
  });

  const wigs = useMemo(
    () => products.filter((product) => product.category === "wigs"),
    []
  );

  const filteredWigs = useMemo(() => {
    const filtered = wigs.filter(
      (wig) =>
        (filters.hairType === "all" || wig.hairType === filters.hairType) &&
        (filters.length === "all" || wig.length === filters.length) &&
        (filters.texture === "all" || wig.texture === filters.texture)
    );

    return sortProducts(filtered, sortBy);
  }, [filters, sortBy, wigs]);

  const hairTypes = [
    { id: "all", name: "All Hair Types", count: wigs.length },
    { id: "brazilian", name: "Brazilian", count: wigs.filter((w) => w.hairType === "brazilian").length },
    { id: "peruvian", name: "Peruvian", count: wigs.filter((w) => w.hairType === "peruvian").length },
    { id: "malaysian", name: "Malaysian", count: wigs.filter((w) => w.hairType === "malaysian").length },
  ];

  const lengths = ["all", '12"', '14"', '16"', '18"', '20"', '22"'].map((length) => ({
    id: length,
    name: length === "all" ? "All Lengths" : length,
  }));

  const textures = [
    { id: "all", name: "All Textures" },
    { id: "straight", name: "Straight" },
    { id: "wave", name: "Wave" },
    { id: "body-wave", name: "Body Wave" },
    { id: "curly", name: "Curly" },
    { id: "kinky-curly", name: "Kinky Curly" },
  ];

  const updateFilter = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  return (
    <main className="min-h-screen bg-white">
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
              Luxury human hair wigs crafted for natural movement, clean installs, and confident everyday wear.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F6F0EA] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Zap, title: "Premium Quality", body: "100% Human Hair" },
              { icon: Shield, title: "Quality Guarantee", body: "30-Day Return" },
              { icon: Truck, title: "Free Shipping", body: "On orders over GH₵1,500" },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex items-center justify-center gap-4">
                {React.createElement(Icon, { className: "text-[#D8B15B]", size: 32 })}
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
            <div className="text-gray-600">
              Showing <span className="font-semibold text-[#0E0E0E]">{filteredWigs.length}</span> of{" "}
              <span className="font-semibold text-[#0E0E0E]">{wigs.length}</span> wigs
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                ["hairType", hairTypes],
                ["length", lengths],
                ["texture", textures],
              ].map(([key, options]) => (
                <select
                  key={key}
                  value={filters[key]}
                  onChange={(event) => updateFilter(key, event.target.value)}
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-[#D8B15B] min-w-40"
                >
                  {options.map((option) => (
                    <option key={option.id} value={option.id}>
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
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                : "space-y-6"
            }
          >
            {filteredWigs.map((wig, index) => (
              <motion.div
                key={wig.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <ProductCard product={wig} viewMode={viewMode} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Wigs;
