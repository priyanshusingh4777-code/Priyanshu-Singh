import React from 'react';
import { Compass, Instagram, Facebook, Youtube, Heart, Sparkles, Send } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Speedways newsletter registered successfully! Get ready for awesome custom drops.");
  };

  return (
    <footer id="global-footer" className="bg-[#06070a] border-t border-white/5 pt-16 pb-8 px-4 relative z-10">
      
      {/* Decorative gradient blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-20 rounded-full bg-orange-600/5 blur-[50px] pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/5">
        
        {/* Brand details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Compass className="h-6 w-6 text-orange-500 animate-spin-slow" />
            <span className="text-lg font-black tracking-tighter text-white">
              BIKEMOD <span className="text-orange-500">AI</span>
            </span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            The premium next-gen automotive AI design platform. Customize paint, wraps, carbon fairings, exhausts, and evaluate spec outputs instantly in real-time.
          </p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-4 pt-2">
            <a href="https://instagram.com" className="text-gray-500 hover:text-orange-500 transition">
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a href="https://facebook.com" className="text-gray-500 hover:text-orange-500 transition">
              <Facebook className="h-4.5 w-4.5" />
            </a>
            <a href="https://youtube.com" className="text-gray-500 hover:text-orange-500 transition">
              <Youtube className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase text-white tracking-widest">Platform</h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li><a href="#studio" className="hover:text-white transition">AI Mod Studio</a></li>
            <li><a href="#gallery" className="hover:text-white transition">Community Showcase</a></li>
            <li><a href="#shops" className="hover:text-white transition">Tuning Shops Finder</a></li>
            <li><a href="#pricing" className="hover:text-white transition">Pricing Plans</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase text-white tracking-widest">Legal &amp; Support</h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li><a href="#privacy" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-white transition">Terms &amp; Conditions</a></li>
            <li><a href="#support" className="hover:text-white transition">Rider Help Center</a></li>
            <li><a href="#api" className="hover:text-white transition">Tuning Garage APIs</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h4 className="text-xs font-black uppercase text-white tracking-widest">Join Speedways</h4>
          <p className="text-xs text-gray-500">Get notified about newly supported models, partner garage rollouts, and pro presets.</p>
          
          <form onSubmit={handleNewsletterSubmit} className="relative">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-3 pr-10 text-xs text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white transition cursor-pointer"
            >
              <Send className="h-3 w-3" />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright line */}
      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-gray-600 font-medium gap-4">
        <p>© {currentYear} BikeMod AI Inc. Designed for premium superbike customizers.</p>
        <p className="flex items-center space-x-1.5">
          <span>Powered by Gemini 3.5 &amp; Google AI Studio</span>
          <Sparkles className="h-3 w-3 text-orange-500" />
        </p>
      </div>

    </footer>
  );
}
