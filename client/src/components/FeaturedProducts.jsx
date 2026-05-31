import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { products } from "../utils/products";

const FeaturedProducts = () => {
  const featuredProducts = products
    .filter((product) => product.isBestseller || product.isNew)
    .sort((a, b) => Number(b.category === "wigs") - Number(a.category === "wigs"))
    .slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
              Featured <span className="text-[#D8B15B]">Collections</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Shop customer-loved wigs, bundles, and care products with clear pricing and live cart actions.
            </p>
          </div>
          <Link
            to="/shop"
            className="border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex justify-center"
          >
            View All Products
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
