// pages/Home.jsx - Enhanced homepage
import React from "react";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/NewsLetter";
import BrandShowcase from "../components/BrandShowcase";

const Home = () => {
  return (
    <main>
      <Hero />
      <BrandShowcase />
      <FeaturedProducts />
      <Categories />
      <Testimonials />
      <Newsletter />
    </main>
  );
};

export default Home;
