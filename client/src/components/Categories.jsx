// components/Categories.jsx - Product categories showcase
import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Human Hair Wigs",
      image:
        "https://images.unsplash.com/photo-1754327544411-c139d3bb5d80?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGh1bWFuJTIwaGFpciUyMHdpZ3N8ZW58MHx8MHx8fDA%3D",
      count: "24 Products",
    },
    {
      id: 2,
      name: "Hair Care",
      image:
        "https://images.unsplash.com/photo-1751313227607-b73d714068a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aHVtYW4lMjBoYWlyJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
      count: "18 Products",
    },
    {
      id: 3,
      name: "Accessories",
      image:
        "https://media.istockphoto.com/id/1466376977/photo/various-hairdresser-tools-flat-lay-on-pink-background-top-view.webp?a=1&b=1&s=612x612&w=0&k=20&c=6MG09bI_ASppa55pgbkp8kTCnP4RHYKX0M3rkAP4bPE=",
      count: "12 Products",
    },
    {
      id: 4,
      name: "Bundles",
      image:
        "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSacRq65b6Ha8zw14ai-QsrMoIN8YMmxLqDFJRVbhVJ1N1N0qkb7yWCa8z1S-iybYrIlthlAc3mqqEFgOFQX0l49f8-vN0Re_OcO8vKHP-ij5Lg9lXdZiYXhuTsbS6pHny87kF0IMU&usqp=CAc",
      count: "16 Products",
    },
  ];

  return (
    <section className="py-20 bg-[#F6F0EA]">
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
            Shop By <span className="text-[#D8B15B]">Category</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our carefully curated collections designed to meet all your
            hair needs.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* Content */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-[#D8B15B] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-200 mb-4">{category.count}</p>

                  <button className="flex items-center gap-2 text-white font-semibold group-hover:text-[#D8B15B] transition-colors">
                    Explore Collection
                    <ChevronRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
