// components/FeaturedProducts.jsx - Premium product showcase
import React from "react";
import { motion } from "framer-motion";
import { Star, Heart, Eye } from "lucide-react";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: "Silky Straight Brazilian Hair",
      price: "$249.99",
      originalPrice: "$299.99",
      image:
        "https://media.istockphoto.com/id/1355243184/photo/studio-shot-of-an-unrecognizable-young-woman-standing-with-her-back-facing-the-camera-to-show.webp?a=1&b=1&s=612x612&w=0&k=20&c=2SLK7Ti_P7-4yArq6rZC1y3JNPzD3k2zuW_5xV93zV4=",
      rating: 4.9,
      reviews: 127,
      isNew: true,
      colors: ["#000000", "#4A3520", "#8B7355", "#C4A484"],
    },
    {
      id: 2,
      name: "Curly Goddess Wig",
      price: "$279.99",
      originalPrice: "$329.99",
      image:
        "https://images.unsplash.com/photo-1664099160144-f6991681878d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y3VybHklMjBnb2RkZXNzJTIwd2lnfGVufDB8fDB8fHww",
      rating: 4.8,
      reviews: 89,
      isNew: true,
      colors: ["#000000", "#3D2B1F", "#654321", "#8B4513"],
    },
    {
      id: 3,
      name: "Deep Wave Human Hair",
      price: "$229.99",
      image:
        "https://media.istockphoto.com/id/1977598496/photo/long-hair-dyeing-in-air-touch-or-shatush-technique-wavy-hairstyle.webp?a=1&b=1&s=612x612&w=0&k=20&c=rkLbuPLfGFJtrkVIYkTsvD3aJCBuw21jl9ZcfzjtptI=",
      rating: 4.7,
      reviews: 203,
      colors: ["#000000", "#2F1B0C", "#5D4037", "#8D6E63"],
    },
    {
      id: 4,
      name: "Body Wave Luxury Bundle",
      price: "$199.99",
      originalPrice: "$249.99",
      image:
        "https://media.istockphoto.com/id/1071959904/photo/deep-wave-curly-black-human-hair-weaves-extensions-bundle.webp?a=1&b=1&s=612x612&w=0&k=20&c=p6XbE0a9Dz5UJqRt5VkTEBMkMab1mVN7nJbmxTwGRBk=",
      rating: 4.9,
      reviews: 156,
      colors: ["#000000", "#3E2723", "#5D4037", "#795548"],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
            Featured <span className="text-[#D8B15B]">Collections</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium selection of luxury hair products, crafted with
            the finest materials for the modern woman.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.isNew && (
                    <span className="bg-[#E7A8C8] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      New
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="bg-[#3BB273] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Sale
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                    <Heart size={18} className="text-gray-600" />
                  </button>
                  <button className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                    <Eye size={18} className="text-gray-600" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#0E0E0E] text-white px-6 py-3 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#D8B15B]">
                  Add to Cart
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 text-[#0E0E0E] group-hover:text-[#D8B15B] transition-colors">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < Math.floor(product.rating)
                            ? "text-[#D8B15B] fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-[#0E0E0E]">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-500 line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Color Options */}
                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <div
                      key={index}
                      className="w-6 h-6 rounded-full border-2 border-gray-200"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
