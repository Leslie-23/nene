import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/useCart";
import { formatCedis } from "../utils/products";
import CatalogImage from "../components/CatalogImage";

const Cart = () => {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const freeShippingThreshold = 1500;
  const shipping = subtotal > freeShippingThreshold || subtotal === 0 ? 0 : 80;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#F6F0EA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0E0E0E] mb-4">
              Shopping <span className="text-[#D8B15B]">Cart</span>
            </h1>
            <p className="text-xl text-gray-600">Review your items and checkout with confidence.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <ShoppingBag size={80} className="text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-700 mb-4">Your cart is empty</h2>
              <p className="text-gray-500 mb-8">Add wigs, bundles, or care products to begin your order.</p>
              <Link
                to="/shop"
                className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors"
              >
                Start Shopping
                <ArrowRight size={20} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex flex-col sm:flex-row gap-6 bg-white border border-gray-100 rounded-xl shadow-sm p-5"
                    >
                      <Link
                        to={`/product/${item.id}`}
                        className="shrink-0 w-24 sm:w-28"
                      >
                        <CatalogImage
                          src={item.image}
                          position={item.imagePosition}
                          alt={item.name}
                          className="w-full aspect-square rounded-lg border border-black/5"
                          backgroundSize="205% 205%"
                        />
                      </Link>

                      <div className="flex-1">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-xl font-semibold text-[#0E0E0E] hover:text-[#D8B15B] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <div className="text-gray-600 space-y-1 my-4">
                          <p>Color: {item.color}</p>
                          {item.length && <p>Length: {item.length}</p>}
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-gray-700">Quantity:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                className="px-3 py-2 text-gray-600 hover:text-[#D8B15B]"
                                aria-label="Decrease quantity"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="px-4 py-2 font-semibold min-w-12 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                className="px-3 py-2 text-gray-600 hover:text-[#D8B15B]"
                                aria-label="Increase quantity"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="sm:text-right">
                            <div className="text-2xl font-bold text-[#0E0E0E] mb-2">
                              {formatCedis(item.price * item.quantity)}
                            </div>
                            <button
                              onClick={() => removeItem(item.key)}
                              className="text-red-500 hover:text-red-700 inline-flex items-center gap-1 text-sm"
                            >
                              <Trash2 size={16} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <div className="bg-[#F6F0EA] rounded-xl p-6 sticky top-24">
                  <h2 className="text-2xl font-bold text-[#0E0E0E] mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">{formatCedis(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold">{shipping === 0 ? "FREE" : formatCedis(shipping)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-semibold">{formatCedis(tax)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>{formatCedis(total)}</span>
                      </div>
                    </div>
                  </div>

                  {subtotal < freeShippingThreshold && (
                    <div className="bg-[#E7A8C8] text-white p-4 rounded-lg mb-6">
                      <p className="text-sm font-semibold">
                        Add {formatCedis(freeShippingThreshold - subtotal)} more for free shipping.
                      </p>
                    </div>
                  )}

                  <Link
                    to="/contact"
                    className="w-full bg-[#D8B15B] hover:bg-[#c9a049] text-white py-4 rounded-lg font-semibold transition-colors mb-4 inline-flex justify-center"
                  >
                    Request Checkout
                  </Link>

                  <Link
                    to="/shop"
                    className="w-full border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white py-4 rounded-lg font-semibold transition-colors inline-flex justify-center"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Cart;
