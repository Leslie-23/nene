// components/ProductCard.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../context/useCart";
import CatalogImage from "./CatalogImage";

const ProductCard = ({
  product,
  viewMode = "grid",
  onAddToCart,
  onAddToWishlist,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(0);
  const { addItem } = useCart();

  // Default product structure
  const {
    name,
    price,
    originalPrice,
    image,
    imagePosition = "full",
    rating,
    reviews,
    isNew = false,
    isBestseller = false,
    isOnSale = false,
    colors = ["#000000"],
    badge,
    stock = 10,
  } = product;
  const productPath = `/product/${product.id}`;

  const handleAddToCart = () => {
    addItem(product, { color: colors[selectedColor] });

    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist(product, !isWishlisted);
    }
  };

  // Grid View Layout
  if (viewMode === "grid") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
        transition={{ duration: 0.3 }}
        className="group bg-white rounded-xl border border-black/5 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <Link to={productPath}>
            <CatalogImage
              src={image}
              position={imagePosition}
              alt={name}
              className="w-full h-80 group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {isBestseller && (
              <span className="bg-[#0E0E0E] text-white px-3 py-1 rounded-full text-xs font-semibold">
                Top Wig
              </span>
            )}
            {isOnSale && originalPrice && (
              <span className="bg-[#3BB273] text-white px-3 py-1 rounded-full text-xs font-semibold">
                Sale
              </span>
            )}
            {isNew && !isBestseller && (
              <span className="bg-[#E7A8C8] text-white px-3 py-1 rounded-full text-xs font-semibold">
                New
              </span>
            )}
            {badge && (
              <span className="bg-[#0E0E0E] text-white px-3 py-1 rounded-full text-xs font-semibold">
                {badge}
              </span>
            )}
          </div>

          {/* Stock Indicator */}
          {stock < 5 && stock > 0 && (
            <div className="absolute top-4 right-4">
              <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Only {stock} left
              </span>
            </div>
          )}

          {stock === 0 && (
            <div className="absolute top-4 right-4">
              <span className="bg-gray-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Out of Stock
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div
            className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300 ${
              isHovered
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-4"
            }`}
          >
            <button
              onClick={handleAddToWishlist}
              className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ${
                isWishlisted
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>

          </div>

          {/* Color Options */}
          {colors.length > 1 && (
            <div
              className={`absolute bottom-4 left-4 flex gap-2 transition-all duration-300 ${
                isHovered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(index)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    selectedColor === index
                      ? "border-[#D8B15B] scale-110"
                      : "border-white hover:border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                  title={`Color option ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#0E0E0E] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              isHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            } ${
              stock === 0
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-[#D8B15B]"
            }`}
          >
            {stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>

        {/* Product Info */}
        <div className="p-5">
          {/* Name */}
          <Link
            to={productPath}
            className="block font-semibold text-lg mb-2 text-[#0E0E0E] group-hover:text-[#D8B15B] transition-colors line-clamp-2"
          >
            {name}
          </Link>

          <div className="text-sm text-gray-500 mb-3">
            {rating} rating · {reviews} reviews
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl font-bold text-[#0E0E0E]">{price}</span>
            {originalPrice && (
              <span className="text-lg text-gray-500 line-through">
                {originalPrice}
              </span>
            )}
          </div>

        </div>
      </motion.div>
    );
  }

  // List View Layout
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-xl border border-black/5 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col md:flex-row">
        {/* Image Container */}
        <div className="md:w-1/3 relative">
          <Link to={productPath}>
            <CatalogImage
              src={image}
              position={imagePosition}
              alt={name}
              className="w-full h-64 md:h-full"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {isNew && (
              <span className="bg-[#E7A8C8] text-white px-3 py-1 rounded-full text-xs font-semibold">
                New
              </span>
            )}
            {isBestseller && (
              <span className="bg-[#D8B15B] text-white px-3 py-1 rounded-full text-xs font-semibold">
                Bestseller
              </span>
            )}
            {isOnSale && originalPrice && (
              <span className="bg-[#3BB273] text-white px-3 py-1 rounded-full text-xs font-semibold">
                Sale
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div
            className={`absolute top-4 right-4 flex gap-2 transition-all duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <button
              onClick={handleAddToWishlist}
              className={`w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-all ${
                isWishlisted
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="md:w-2/3 p-6">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex-1">
              {/* Name */}
              <Link
                to={productPath}
                className="block text-xl font-semibold mb-3 text-[#0E0E0E] group-hover:text-[#D8B15B] transition-colors"
              >
                {name}
              </Link>

              <div className="text-sm text-gray-500 mb-4">
                {rating} rating · {reviews} reviews
              </div>

              {/* Color Options */}
              {colors.length > 1 && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    Available Colors:
                  </p>
                  <div className="flex gap-2">
                    {colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedColor(index)}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${
                          selectedColor === index
                            ? "border-[#D8B15B] scale-110"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              {/* Price */}
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-[#0E0E0E]">
                  {price}
                </span>
                {originalPrice && (
                  <span className="text-lg text-gray-500 line-through">
                    {originalPrice}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={stock === 0}
                  className={`flex items-center gap-2 bg-[#0E0E0E] text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                    stock === 0
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-[#D8B15B]"
                  }`}
                >
                  <ShoppingBag size={18} />
                  {stock === 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

ProductCard.defaultProps = {
  product: {
    id: 1,
    name: "Product Name",
    price: "GH₵0",
    image: "",
    rating: 5,
    reviews: 0,
    category: "",
    isNew: false,
    isBestseller: false,
    isOnSale: false,
    colors: ["#000000"],
    stock: 10,
  },
  viewMode: "grid",
  onAddToCart: () => {},
  onAddToWishlist: () => {},
};

export default ProductCard;
