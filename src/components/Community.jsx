"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    quote: "It started as a group of guys who liked cars. Now it's a brotherhood that travels the state together.",
    author: "Rahul S.",
    role: "Founding Member",
    image: "/gallery/image.png",
  },
  {
    id: 2,
    quote: "The energy during a night convoy with 20 Ritz lined up... there's nothing else like it in Kerala.",
    author: "Arjun M.",
    role: "Build Enthusiast",
    image: "/gallery/image(1).png",
  },
  {
    id: 3,
    quote: "I joined for the cars, but I stayed for the people. The club helps you push your build to the next level.",
    author: "Vishnu K.",
    role: "Core Member",
    image: "/gallery/image(2).png",
  },
];

export default function Community() {
  return (
    <section id="community" className="py-24 sm:py-32 relative bg-background-dark overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.05),transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
            The Brotherhood
          </span>
          <h2 className="font-bebas text-6xl md:text-8xl text-white tracking-widest mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Why We <span className="text-brand-red text-glow">Ride</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg md:text-xl font-light">
            Behind every steering wheel is a story. Our members are connected by oil, tarmac, and a shared vision of automotive perfection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <Quote className="w-12 h-12 text-brand-red/20 absolute top-6 right-6" />
              <p className="text-gray-300 text-lg italic leading-relaxed mb-8 relative z-10">
                &quot;{item.quote}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-red/50">
                  <Image src={item.image} alt={item.author} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-white font-bold tracking-wider uppercase text-sm">
                    {item.author}
                  </h4>
                  <p className="text-brand-red text-xs uppercase tracking-widest font-bold">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
