"use client";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background with Parallax/Zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero.jpg')" }}
        />
        {/* Dark Cinematic Overlay */}
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black via-black/40 to-black/30" />
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      </motion.div>

      {/* Particles/Smoke Effect Placeholder (Using CSS gradients) */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none bg-[radial-gradient(circle_at_50%_80%,rgba(220,38,38,0.15),transparent_60%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-brand-red font-bold uppercase tracking-[0.3em] text-xs sm:text-sm mb-4"
        >
          Kerala&apos;s Ritz Community
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-bebas text-6xl sm:text-8xl md:text-8xl text-white mb-6 leading-none tracking-tight text-glow"
        >
          Built Beyond Roads
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-gray-300 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 font-light"
        >
          A premium community of passionate Maruti Suzuki Ritz enthusiasts driven by culture, builds, and unforgettable rides.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="#builds"
            className="px-8 py-4 bg-brand-red text-white font-bold uppercase tracking-widest rounded text-sm hover:bg-brand-red-hover transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.7)] w-full sm:w-auto"
          >
            Explore Builds
          </a>
          <a
            href="#join"
            className="px-8 py-4 bg-white/10 text-white border border-white/20 backdrop-blur-md font-bold uppercase tracking-widest rounded text-sm hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
          >
            Join Community
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
