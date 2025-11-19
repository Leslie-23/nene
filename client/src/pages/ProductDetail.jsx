// pages/ProductDetail.jsx - Detailed product page
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: 1,
    name: "Silky Straight Brazilian Hair",
    price: "$249.99",
    originalPrice: "$299.99",
    rating: 4.9,
    reviews: 127,
    description:
      "Experience the ultimate luxury with our premium Brazilian straight hair. This 100% human hair is soft, silky, and perfect for any style. Double wefted for durability and available in multiple lengths.",
    features: [
      "100% Virgin Brazilian Hair",
      "Double Wefted for Durability",
      "Can be Styled & Colored",
      "Tangle-Free & Shed-Resistant",
      "Natural Luster & Softness",
    ],
    images: [
      "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1559622214-f8a9850965bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1588248242338-84b8d9318afc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    ],
    colors: [
      { name: "Jet Black", value: "#000000" },
      { name: "Dark Brown", value: "#4A3520" },
      { name: "Medium Brown", value: "#8B7355" },
      { name: "Light Brown", value: "#C4A484" },
    ],
    lengths: ['12"', '14"', '16"', '18"', '20"', '22"'],
    stock: 15,
  };

  const relatedProducts = [
    // Sample related products
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Product Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative rounded-2xl overflow-hidden bg-gray-100">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                  <Heart size={20} className="text-gray-600" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-1 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index
                        ? "border-[#D8B15B]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Breadcrumb */}
              <nav className="text-sm text-gray-500">
                <a href="/" className="hover:text-[#D8B15B]">
                  Home
                </a>{" "}
                /
                <a href="/shop" className="hover:text-[#D8B15B]">
                  {" "}
                  Shop
                </a>{" "}
                /<span className="text-[#0E0E0E]"> {product.name}</span>
              </nav>

              {/* Title & Rating */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#0E0E0E] mb-2">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={`${
                          i < Math.floor(product.rating)
                            ? "text-[#D8B15B] fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-gray-600">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                  <span className="text-green-600 font-semibold">
                    In Stock ({product.stock})
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-[#0E0E0E]">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="bg-[#E7A8C8] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Save $
                    {(
                      parseFloat(product.originalPrice.replace("$", "")) -
                      parseFloat(product.price.replace("$", ""))
                    ).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Color</h3>
                <div className="flex gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(index)}
                      className={`w-12 h-12 rounded-full border-2 ${
                        selectedColor === index
                          ? "border-[#D8B15B]"
                          : "border-gray-300"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Length Selection */}
              <div>
                <h3 className="font-semibold text-lg mb-3">Length</h3>
                <div className="flex flex-wrap gap-3">
                  {product.lengths.map((length, index) => (
                    <button
                      key={index}
                      className="border-2 border-gray-300 hover:border-[#D8B15B] px-4 py-2 rounded-lg font-semibold transition-colors"
                    >
                      {length}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-600 hover:text-[#D8B15B]"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-gray-600 hover:text-[#D8B15B]"
                  >
                    +
                  </button>
                </div>

                <button className="flex-1 bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                  Add to Cart - {product.price}
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 border-t border-gray-200">
                <div className="flex items-center gap-3">
                  <Truck className="text-[#D8B15B]" size={24} />
                  <div>
                    <div className="font-semibold">Free Shipping</div>
                    <div className="text-sm text-gray-600">
                      On orders over $150
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RotateCcw className="text-[#D8B15B]" size={24} />
                  <div>
                    <div className="font-semibold">30-Day Return</div>
                    <div className="text-sm text-gray-600">
                      Money back guarantee
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="text-[#D8B15B]" size={24} />
                  <div>
                    <div className="font-semibold">Secure Payment</div>
                    <div className="text-sm text-gray-600">100% protected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
