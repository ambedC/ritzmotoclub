"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const builds = [
  {
    id: 1,
    name: "Project Phantom",
    desc: "Matte black wrap with aggressive aero kit and tuned suspension.",
    tags: ["Stage 2", "Aero Kit", "Coilovers"],
    image: "/gallery/image.png",
  },
  {
    id: 2,
    name: "Crimson Ghost",
    desc: "Custom deep red paint, forged alloys, and a roaring exhaust note.",
    tags: ["Custom Paint", "Exhaust", "Forged"],
    image: "/gallery/image(1).png",
  },
  {
    id: 3,
    name: "Urban Stealth",
    desc: "Minimalist exterior hiding a fully built track-ready powertrain.",
    tags: ["Track Spec", "Engine Swap", "Stripped"],
    image: "/gallery/image(2).png",
  },
];

export default function Builds() {
  return (
    <section id="builds" className="py-24 relative bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-wider mb-2">
              Featured <span className="text-brand-red">Builds</span>
            </h2>
            <div className="w-24 h-1 bg-brand-red mb-4" />
            <p className="text-gray-400 max-w-xl">
              Machines engineered to command attention. Discover the finest Ritz builds in our community.
            </p>
          </div>
          <a href="#" className="text-brand-red uppercase font-bold tracking-widest text-sm hover:text-white transition-colors flex items-center gap-2 group">
            View All Builds
            <span className="block transform group-hover:translate-x-2 transition-transform">→</span>
          </a>
        </motion.div>

        {/* Horizontal scroll mobile, grid desktop */}
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar md:grid md:grid-cols-3 gap-6 md:gap-8 pb-8 -mx-6 px-6 md:mx-0 md:px-0">
          {builds.map((build, idx) => (
            <motion.div
              key={build.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="min-w-[85vw] sm:min-w-[400px] md:min-w-0 snap-center group"
            >
              <div className="glass-card rounded-2xl overflow-hidden border border-white/5 group-hover:border-brand-red/50 transition-colors duration-500 relative h-full">
                
                {/* Image Container with Zoom */}
                <div className="relative h-64 md:h-80 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <Image
                    src={build.image}
                    alt={build.name}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Glow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                </div>

                {/* Content */}
                <div className="p-6 relative z-20 -mt-16">
                  <h3 className="font-bebas text-3xl text-white mb-2 tracking-wide group-hover:text-brand-red transition-colors">
                    {build.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {build.desc}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {build.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300 font-medium tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
