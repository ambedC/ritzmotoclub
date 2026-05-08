"use client";
import { motion } from "framer-motion";

const stats = [
  { label: "Members", value: "500+", color: "text-brand-red" },
  { label: "Rides", value: "120+", color: "text-white" },
  { label: "Cities", value: "15+", color: "text-white" },
  { label: "Memories", value: "Endless", color: "text-brand-red" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-background-dark bg-noise">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white mb-6 tracking-wide">
              More Than Just <br />
              <span className="text-brand-red">Machine & Metal</span>
            </h2>
            <div className="w-20 h-1 bg-brand-red mb-8" />
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Ritz Moto Club isn’t just a car club; it’s a culture. Born in Kerala, our community celebrates the unique aesthetic and dynamic performance of the Maruti Suzuki Ritz. We bring together enthusiasts who refuse to settle for ordinary.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Whether it’s midnight city runs, scenic coastal convoys, or aggressive hill climbs, we drive to create stories. Our builds are reflections of our personalities, and our rides are where those personalities clash and combine.
            </p>
          </motion.div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-card p-8 rounded-xl flex flex-col justify-center items-center text-center relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <h3 className={`font-bebas text-4xl sm:text-5xl ${stat.color} mb-2 relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]`}>
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-sm tracking-widest uppercase font-bold relative z-10">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
