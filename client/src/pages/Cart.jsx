// pages/Cart.jsx - Shopping cart page
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Silky Straight Brazilian Hair",
      price: 249.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      color: "Jet Black",
      length: '16"',
    },
    {
      id: 2,
      name: "Curly Goddess Wig",
      price: 279.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1559622214-f8a9850965bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      color: "Dark Brown",
      length: '18"',
    },
  ]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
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
            <p className="text-xl text-gray-600">
              Review your items and proceed to checkout
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cartItems.length === 0 ? (
            // Empty Cart
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-20"
            >
              <ShoppingBag size={80} className="text-gray-300 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-600 mb-4">
                Your cart is empty
              </h2>
              <p className="text-gray-500 mb-8">
                Start shopping to add items to your cart
              </p>
              <a
                href="/shop"
                className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors"
              >
                Start Shopping
                <ArrowRight size={20} />
              </a>
            </motion.div>
          ) : (
            // Cart with Items
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-6">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex flex-col sm:flex-row gap-6 bg-white rounded-2xl shadow-lg p-6"
                    >
                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-32 h-32 object-cover rounded-lg flex-shrink-0"
                      />

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                          {item.name}
                        </h3>
                        <div className="text-gray-600 space-y-1 mb-4">
                          <p>Color: {item.color}</p>
                          <p>Length: {item.length}</p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-gray-700">
                              Quantity:
                            </span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                className="px-3 py-1 text-gray-600 hover:text-[#D8B15B]"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="px-4 py-1 font-semibold min-w-12 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                className="px-3 py-1 text-gray-600 hover:text-[#D8B15B]"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-2xl font-bold text-[#0E0E0E] mb-2">
                              ${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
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

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="lg:col-span-1"
              >
                <div className="bg-[#F6F0EA] rounded-2xl p-6 sticky top-6">
                  <h2 className="text-2xl font-bold text-[#0E0E0E] mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold">
                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-semibold">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-300 pt-4">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {subtotal < 150 && (
                    <div className="bg-[#E7A8C8] text-white p-4 rounded-lg mb-6">
                      <p className="text-sm font-semibold">
                        Add ${(150 - subtotal).toFixed(2)} more for FREE
                        shipping!
                      </p>
                    </div>
                  )}

                  <button className="w-full bg-[#D8B15B] hover:bg-[#c9a049] text-white py-4 rounded-lg font-semibold transition-colors mb-4">
                    Proceed to Checkout
                  </button>

                  <button className="w-full border-2 border-[#0E0E0E] text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white py-4 rounded-lg font-semibold transition-colors">
                    Continue Shopping
                  </button>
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
