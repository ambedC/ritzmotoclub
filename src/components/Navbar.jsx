"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Builds", href: "/builds" },
  { name: "Rides", href: "/rides" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Area */}
        <Link href="/" className="flex items-center gap-3 z-50">
          <Image
            src="/logo.png"
            alt="Ritz Moto Club"
            width={40}
            height={40}
            className="w-10 h-10 object-contain"
          />
          <span className="font-bebas text-2xl tracking-wider text-white hidden sm:block">
            Ritz Moto Club
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50">
          <Link
            href="/join"
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold uppercase tracking-wider rounded transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)]"
          >
            Join Club
          </Link>
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isMobileMenuOpen ? "100vh" : 0 }}
        className="md:hidden overflow-hidden bg-background-dark/95 backdrop-blur-xl absolute top-0 left-0 w-full"
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-2xl font-bebas tracking-wider text-white hover:text-brand-red transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/join"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-8 py-3 bg-brand-red text-white font-bold uppercase tracking-widest mt-4"
          >
            Join Club
          </Link>
        </div>
      </motion.div>
    </motion.nav>
  );
}
