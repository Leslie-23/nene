// App.jsx - Updated with routing
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingHelp from "./components/FloatingHelp";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import "./App.css";
import Wigs from "./pages/Wigs";
import HairCare from "./pages/HairCare";
import NotFound from "./pages/NotFound";
function App() {
  return (
    // <Router>
    <div className="min-h-screen bg-[#F6F0EA]">
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wigs" element={<Wigs />} />
        <Route path="/hair-care" element={<HairCare />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <FloatingHelp />
    </div>
    // </Router>
  );
}

export default App;
