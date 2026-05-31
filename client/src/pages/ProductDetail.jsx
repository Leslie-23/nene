import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Star,
  Heart,
  Truck,
  Shield,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import CatalogImage from "../components/CatalogImage";
import { useCart } from "../context/useCart";
import { formatCedis, getProductById, parsePrice, products } from "../utils/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedLength, setSelectedLength] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  if (!product) {
    return (
      <main className="min-h-screen bg-white py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-[#0E0E0E] mb-4">Product not found</h1>
          <p className="text-gray-600 mb-8">This item may have moved or is no longer available.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#0E0E0E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#D8B15B] transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const gallery = product.images || [product.image];
  const lengths = product.length
    ? ['12"', '14"', '16"', '18"', '20"', '22"']
    : [];
  const saveAmount = product.originalPrice
    ? parsePrice(product.originalPrice) - parsePrice(product.price)
    : 0;
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-white">
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-gray-100">
                <CatalogImage
                  src={gallery[selectedImage]}
                  position={product.imagePosition}
                  alt={product.name}
                  className="w-full h-96 lg:h-[500px]"
                />
                <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                  <Heart size={20} className="text-gray-600" />
                </button>
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-4">
                  {gallery.map((image, index) => (
                    <button
                      key={image}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-1 h-20 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index ? "border-[#D8B15B]" : "border-transparent"
                      }`}
                    >
                      <CatalogImage
                        src={image}
                        position={product.imagePosition}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <nav className="text-sm text-gray-500">
                <Link to="/" className="hover:text-[#D8B15B]">Home</Link>
                {" / "}
                <Link to="/shop" className="hover:text-[#D8B15B]">Shop</Link>
                <span className="text-[#0E0E0E]"> / {product.name}</span>
              </nav>

              <div>
                <p className="text-sm text-[#D8B15B] font-semibold uppercase tracking-wide mb-2">
                  {product.categoryLabel}
                </p>
                <h1 className="text-3xl md:text-4xl font-bold text-[#0E0E0E] mb-3">
                  {product.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={20}
                        className={
                          index < Math.floor(product.rating)
                            ? "text-[#D8B15B] fill-current"
                            : "text-gray-300"
                        }
                      />
                    ))}
                    <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
                  </div>
                  <span className="text-green-600 font-semibold">In Stock ({product.stock})</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <span className="text-3xl font-bold text-[#0E0E0E]">{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through">{product.originalPrice}</span>
                    <span className="bg-[#E7A8C8] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Save {formatCedis(saveAmount)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed">{product.description}</p>

              <div>
                <h3 className="font-semibold text-lg mb-3">Color</h3>
                <div className="flex gap-3">
                  {product.colors.map((color, index) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(index)}
                      className={`w-12 h-12 rounded-full border-2 ${
                        selectedColor === index ? "border-[#D8B15B]" : "border-gray-300"
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Select color ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              {lengths.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Length</h3>
                  <div className="flex flex-wrap gap-3">
                    {lengths.map((length) => (
                      <button
                        key={length}
                        onClick={() => setSelectedLength(length)}
                        className={`border-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                          selectedLength === length
                            ? "border-[#D8B15B] text-[#D8B15B]"
                            : "border-gray-300 hover:border-[#D8B15B]"
                        }`}
                      >
                        {length}
                      </button>
                    ))}
                  </div>
                </div>
              )}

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
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-4 py-3 text-gray-600 hover:text-[#D8B15B]"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    addItem(product, {
                      color: product.colors[selectedColor],
                      length: selectedLength || product.length,
                      quantity,
                    })
                  }
                  className="flex-1 bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Add to Cart - {formatCedis(parsePrice(product.price) * quantity)}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 border-t border-gray-200">
                {[
                  { icon: Truck, title: "Free Shipping", body: "On orders over GH₵1,500" },
                  { icon: RotateCcw, title: "30-Day Return", body: "Money back guarantee" },
                  { icon: Shield, title: "Secure Payment", body: "100% protected" },
                ].map(({ icon: Icon, title, body }) => (
                  <div key={title} className="flex items-center gap-3">
                    {React.createElement(Icon, { className: "text-[#D8B15B]", size: 24 })}
                    <div>
                      <div className="font-semibold">{title}</div>
                      <div className="text-sm text-gray-600">{body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="py-16 bg-[#F6F0EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#0E0E0E] mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
