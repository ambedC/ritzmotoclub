"use client";
import { motion } from "framer-motion";
import { MapPin, Route, Moon, Mountain } from "lucide-react";

const experiences = [
  {
    id: 1,
    title: "Munnar Run",
    route: "Kochi → Munnar",
    distance: "130 km",
    atmosphere: "Misty mornings, hairpin bends, and cold engine revs.",
    icon: Mountain,
    color: "from-blue-500/20 to-transparent",
  },
  {
    id: 2,
    title: "Night Convoy",
    route: "Trivandrum City Limits",
    distance: "45 km",
    atmosphere: "Neon lights, empty streets, and the echo of exhausts.",
    icon: Moon,
    color: "from-purple-500/20 to-transparent",
  },
  {
    id: 3,
    title: "Coastal Drive",
    route: "Alappuzha → Varkala",
    distance: "115 km",
    atmosphere: "Sunsets, ocean breeze, and a perfect line of cars.",
    icon: Route,
    color: "from-orange-500/20 to-transparent",
  },
  {
    id: 4,
    title: "Wayanad Hill Climb",
    route: "Calicut → Wayanad",
    distance: "85 km",
    atmosphere: "Aggressive climbs, dense forests, and ultimate handling tests.",
    icon: MapPin,
    color: "from-emerald-500/20 to-transparent",
  },
];

export default function RideExperiences() {
  return (
    <section id="rides" className="py-24 sm:py-32 relative bg-background-dark overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] opacity-10 blur-3xl pointer-events-none rounded-full bg-brand-red" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-bebas text-5xl md:text-7xl text-white tracking-wider mb-4">
            Unforgettable <span className="text-brand-red">Rides</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            It&apos;s not about the destination, but the convoy that gets you there. Experience the thrill of our signature routes.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-red/50 to-transparent -translate-x-1/2" />

          <div className="space-y-12 md:space-y-24">
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              const isEven = idx % 2 === 0;
              
              return (
                <div key={exp.id} className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-5/12"
                  >
                    <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-brand-red/30 transition-colors">
                      <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      
                      <div className="relative z-10">
                        <Icon className="w-10 h-10 text-brand-red mb-6 opacity-80" />
                        <h3 className="font-bebas text-4xl text-white tracking-wide mb-2">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm font-medium text-gray-300 uppercase tracking-widest mb-4">
                          <span>{exp.route}</span>
                          <span className="w-1 h-1 rounded-full bg-brand-red" />
                          <span>{exp.distance}</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                          {exp.atmosphere}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Center Node (Desktop only) */}
                  <div className="hidden md:flex w-2/12 justify-center relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                      className="w-4 h-4 rounded-full bg-brand-red shadow-[0_0_15px_rgba(220,38,38,1)] z-10"
                    />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
