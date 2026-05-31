// pages/About.jsx - Brand story page
import React from "react";
import { motion } from "framer-motion";
import { Crown, Heart, Users, Target, Award, Globe } from "lucide-react";
import { storeImages } from "../utils/images";
import CatalogImage from "../components/CatalogImage";

const About = () => {
  const values = [
    {
      icon: <Crown size={32} />,
      title: "Quality Excellence",
      description:
        "We never compromise on quality, ensuring every product meets our highest standards.",
    },
    {
      icon: <Heart size={32} />,
      title: "Customer Love",
      description:
        "Our customers are at the heart of everything we do. Their satisfaction drives us.",
    },
    {
      icon: <Users size={32} />,
      title: "Community",
      description:
        "Building a community of confident, beautiful women who support each other.",
    },
    {
      icon: <Target size={32} />,
      title: "Innovation",
      description:
        "Constantly evolving to bring you the latest in hair technology and trends.",
    },
  ];

  const milestones = [
    {
      year: "2018",
      event: "NeneCollectionz Founded",
      description: "Started with a vision to redefine beauty standards",
    },
    {
      year: "2019",
      event: "First Product Line",
      description: "Launched our signature Brazilian hair collection",
    },
    {
      year: "2020",
      event: "International Shipping",
      description: "Expanded to serve customers worldwide",
    },
    {
      year: "2022",
      event: "10,000+ Customers",
      description: "Reached a major milestone in our journey",
    },
    {
      year: "2023",
      event: "Award Winning",
      description: "Recognized as Best Hair Brand 2023",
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
              Our <span className="text-[#D8B15B]">Story</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a passionate vision to a leading beauty brand, discover the
              journey of NeneCollectionz and our commitment to empowering women
              through luxury hair products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <CatalogImage
                src={storeImages.catalogAccessories}
                position="100% 100%"
                alt="Premium hair styling and wig consultation"
                className="rounded-xl shadow-2xl w-full aspect-[4/3]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-2 text-[#D8B15B]">
                <Award size={20} />
                <span className="font-semibold uppercase tracking-wide">
                  Our Mission
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E]">
                Empowering <span className="text-[#D8B15B]">Beauty</span>
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                At NeneCollectionz, we believe that every woman deserves to feel
                confident and beautiful. Our mission is to provide premium
                quality hair products that enhance natural beauty while
                celebrating individuality and self-expression.
              </p>

              <p className="text-lg text-gray-600 leading-relaxed">
                Founded by Nene Ama, a passionate entrepreneur with deep roots
                in Ghanaian beauty traditions, we combine ancestral wisdom with
                modern innovation to create products that truly make a
                difference.
              </p>

              <div className="flex items-center gap-4 pt-6">
                <div className="w-16 h-16 bg-[#F6F0EA] rounded-full flex items-center justify-center">
                  <Globe className="text-[#D8B15B]" size={32} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Global Vision</h4>
                  <p className="text-gray-600">
                    Bringing African beauty excellence to the world
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#F6F0EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
              Our <span className="text-[#D8B15B]">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at NeneCollectionz
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-[#D8B15B] rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#0E0E0E] mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0E0E0E] mb-4">
              Our <span className="text-[#D8B15B]">Journey</span>
            </h2>
          </motion.div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="flex-1 text-right">
                  {index % 2 === 0 && (
                    <div>
                      <div className="text-2xl font-bold text-[#D8B15B] mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                        {milestone.event}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  )}
                </div>

                <div className="w-4 h-4 bg-[#D8B15B] rounded-full relative">
                  <div className="absolute top-1/2 left-1/2 w-8 h-8 border-2 border-[#D8B15B] rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                </div>

                <div className="flex-1">
                  {index % 2 !== 0 && (
                    <div>
                      <div className="text-2xl font-bold text-[#D8B15B] mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-semibold text-[#0E0E0E] mb-2">
                        {milestone.event}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
