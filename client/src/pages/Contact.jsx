// pages/Contact.jsx - Contact page with form
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Instagram, Facebook, Youtube } from "lucide-react";
import { storeImages } from "../utils/images";
import CatalogImage from "../components/CatalogImage";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Message received. We will reply within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: "Phone",
      details: "+1 (555) 123-4567",
      description: "Mon-Fri from 8am to 6pm",
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      details: "hello@nenecollectionz.com",
      description: "We reply within 24 hours",
    },
    {
      icon: <MapPin size={24} />,
      title: "Office",
      details: "Accra, Ghana",
      description: "Visit our showroom",
    },
    {
      icon: <Clock size={24} />,
      title: "Working Hours",
      details: "Mon - Fri: 9:00 - 18:00",
      description: "Weekend: 10:00 - 16:00",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-[#F6F0EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-[#0E0E0E] mb-6">
              Get In <span className="text-[#D8B15B]">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h2 className="text-3xl font-bold text-[#0E0E0E] mb-8">
                Contact <span className="text-[#D8B15B]">Information</span>
              </h2>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#D8B15B] rounded-full flex items-center justify-center text-white flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#0E0E0E]">
                        {info.title}
                      </h3>
                      <p className="text-gray-800 font-medium">
                        {info.details}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="mt-12">
                <h3 className="font-semibold text-lg text-[#0E0E0E] mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-4">
                  {[
                    { label: "Instagram", href: "https://instagram.com", icon: Instagram },
                    { label: "Facebook", href: "https://facebook.com", icon: Facebook },
                    { label: "YouTube", href: "https://youtube.com", icon: Youtube },
                  ].map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="w-10 h-10 bg-[#F6F0EA] rounded-full flex items-center justify-center text-[#0E0E0E] hover:bg-[#D8B15B] hover:text-white transition-colors"
                    >
                      {React.createElement(Icon, { size: 18 })}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold text-[#0E0E0E] mb-6">
                  Send Us a <span className="text-[#D8B15B]">Message</span>
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D8B15B] transition-colors"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-gray-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D8B15B] transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D8B15B] transition-colors"
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D8B15B] transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#D8B15B] hover:bg-[#c9a049] text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                  >
                    <Send size={20} />
                    Send Message
                  </button>
                  {status && <p className="text-[#3BB273] font-semibold">{status}</p>}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-[#F6F0EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
              Visit Our <span className="text-[#D8B15B]">Showroom</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Come see our products in person and get personalized styling
              advice from our experts.
            </p>
          </motion.div>

          <div className="relative rounded-xl h-96 overflow-hidden shadow-xl">
            <CatalogImage
              src={storeImages.catalogAccessories}
              position="100% 100%"
              alt="NeneCollectionz Accra showroom"
              className="w-full h-full"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <div>
                <MapPin size={48} className="mx-auto mb-4 text-[#D8B15B]" />
                <p className="text-2xl font-bold">Accra Showroom</p>
                <p className="text-sm mt-2">Book a wig fitting or product consultation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
