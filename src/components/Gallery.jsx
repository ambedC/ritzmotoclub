"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = ["All", "Convoys", "Meets", "Builds", "Night Rides"];

const galleryImages = [
  { id: 1, src: "/gallery/image.png", category: "Builds", size: "tall" },
  { id: 2, src: "/gallery/image(1).png", category: "Convoys", size: "wide" },
  { id: 3, src: "/gallery/image(2).png", category: "Builds", size: "square" },
  { id: 4, src: "/gallery/image (3).png", category: "Night Rides", size: "tall" },
  { id: 5, src: "/gallery/image.png", category: "Meets", size: "square" },
  { id: 6, src: "/gallery/image(1).png", category: "Convoys", size: "wide" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredImages = galleryImages.filter(
    (img) => activeTab === "All" || img.category === activeTab
  );

  return (
    <section id="gallery" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-wider mb-8">
            Visual <span className="text-brand-red">Stories</span>
          </h2>
          
          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === cat
                    ? "bg-brand-red text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry-ish Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
          <AnimatePresence>
            {filteredImages.map((img) => {
              const spanClass = 
                img.size === 'tall' ? 'row-span-2' : 
                img.size === 'wide' ? 'md:col-span-2' : '';

              return (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`relative rounded-xl overflow-hidden group cursor-pointer ${spanClass}`}
                >
                  <Image
                    src={img.src}
                    alt={img.category}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="font-bebas text-2xl tracking-widest text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
