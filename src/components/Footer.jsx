"use client";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo.png"
                alt="Ritz Moto Club"
                width={50}
                height={50}
                className="w-12 h-12 object-contain"
              />
              <span className="font-bebas text-3xl tracking-wider text-white">
                Ritz Moto Club
              </span>
            </Link>
            <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
              An elite automotive culture brand from Kerala. Driven by passion, built beyond roads.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex gap-12 sm:gap-24 text-center md:text-left">
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Explore</h4>
              <ul className="space-y-4">
                <li><Link href="/about" className="text-gray-400 hover:text-brand-red text-sm transition-colors">About Us</Link></li>
                <li><Link href="/builds" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Builds</Link></li>
                <li><Link href="/rides" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Ride Experiences</Link></li>
                <li><Link href="/builds" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Gallery</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Connect</h4>
              <ul className="space-y-4">
                <li><Link href="/" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Community</Link></li>
                <li><Link href="/join" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Join Club</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-brand-red text-sm transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
          <p className="text-gray-600 text-xs tracking-wider uppercase">
            &copy; {new Date().getFullYear()} Ritz Moto Club. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-brand-red transition-colors" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-brand-red transition-colors" aria-label="YouTube">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 7.1C2.6 5.9 3.5 5 4.7 4.9 7 4.5 12 4.5 12 4.5s5 0 7.3.4c1.2.1 2.1 1 2.2 2.2.4 2.3.4 4.9.4 4.9s0 2.6-.4 4.9c-.1 1.2-1 2.1-2.2 2.2-2.3.4-7.3.4-7.3.4s-5 0-7.3-.4c-1.2-.1-2.1-1-2.2-2.2-.4-2.3-.4-4.9-.4-4.9s0-2.6.4-4.9z"/><polygon points="10 15 15 12 10 9 10 15"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
