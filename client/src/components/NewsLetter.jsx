// components/Newsletter.jsx - Email subscription section
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Shield, Truck, Headphones } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(`Thanks. ${email} is on the list.`);
    setEmail("");
  };

  const features = [
    {
      icon: <Truck size={24} />,
      title: "Free Shipping",
      description: "On orders over GH₵1,500",
    },
    {
      icon: <Shield size={24} />,
      title: "Secure Payment",
      description: "100% protected payments",
    },
    {
      icon: <Headphones size={24} />,
      title: "24/7 Support",
      description: "Get help anytime",
    },
  ];

  return (
    <section className="py-20 bg-[#0E0E0E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Newsletter Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Stay <span className="text-[#D8B15B]">Connected</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              Subscribe to our newsletter and be the first to know about new
              collections, exclusive offers, and beauty tips.
            </p>

            <form onSubmit={handleSubmit} className="flex gap-4 max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-[#D8B15B] transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
              >
                <Send size={20} />
                Subscribe
              </button>
            </form>
            {status && <p className="text-[#D8B15B] text-sm mt-3">{status}</p>}
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div className="text-[#D8B15B]">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
