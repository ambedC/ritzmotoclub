"use client";
import { motion } from "framer-motion";

export default function JoinClub() {
  return (
    <section id="join" className="py-32 relative overflow-hidden flex items-center justify-center">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-brand-red opacity-20 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 sm:p-16 border border-brand-red/20 shadow-[0_0_50px_rgba(220,38,38,0.15)] relative overflow-hidden"
        >
          {/* subtle interior glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="text-center mb-12 relative z-10">
            <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-widest mb-4">
              Enter The <span className="text-brand-red">Circle</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Submit your details to apply. Membership is strictly curated for passionate Ritz owners.
            </p>
          </div>

          <form className="space-y-6 relative z-10 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
                  placeholder="Rahul Menon"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">City</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
                  placeholder="Kochi, Kerala"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Vehicle Spec</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
                  placeholder="Ritz VXI 2011, Stage 1"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Instagram Handle</label>
                <input
                  type="text"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition-all"
                  placeholder="@yourhandle"
                />
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                className="w-full py-4 bg-brand-red text-white font-bold uppercase tracking-widest rounded-lg text-sm md:text-base hover:bg-brand-red-hover transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.7)]"
              >
                Become Part Of The Story
              </button>
            </div>
          </form>

        </motion.div>
      </div>
    </section>
  );
}
