import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Sparkles } from "lucide-react";
import CatalogImage from "../components/CatalogImage";
import { storeImages } from "../utils/images";

const NotFound = () => {
  return (
    <main className="min-h-screen bg-[#F6F0EA]">
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="display-font text-8xl md:text-9xl text-[#D8B15B] leading-none">
                404
              </p>
              <h1 className="text-5xl md:text-7xl text-[#0E0E0E] mb-5">
                This Style Is Off The Rack
              </h1>
              <p className="text-lg text-gray-600 max-w-xl mb-8">
                The page you opened is not available. Start with our wigs or
                browse the full collection.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/wigs"
                  className="inline-flex items-center justify-center gap-2 bg-[#0E0E0E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#D8B15B] transition-colors"
                >
                  <Sparkles size={18} />
                  Shop Wigs
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#0E0E0E] text-[#0E0E0E] px-6 py-3 rounded-lg font-semibold hover:bg-[#0E0E0E] hover:text-white transition-colors"
                >
                  <Search size={18} />
                  Browse Shop
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-[#0E0E0E] hover:text-[#D8B15B] transition-colors"
                >
                  <ArrowLeft size={18} />
                  Home
                </Link>
              </div>
            </div>

            <CatalogImage
              src={storeImages.catalogWigs}
              position="100% 0%"
              alt="Curly lace-front wig from NeneCollectionz"
              className="w-full aspect-[4/5] rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
