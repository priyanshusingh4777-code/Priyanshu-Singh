import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Shield, Zap, Flame, Compass } from 'lucide-react';
import { SUPPORTED_MODELS } from '../data';
import { Motorcycle } from '../types';

import heroBike from '../assets/images/hero_bike_1784527150958.jpg';

interface HeroSectionProps {
  onNavigateToStudio: (bike?: Motorcycle) => void;
  onNavigateToGallery: () => void;
}

export default function HeroSection({ onNavigateToStudio, onNavigateToGallery }: HeroSectionProps) {
  const [activeModelIndex, setActiveModelIndex] = useState(0);

  const stats = [
    { label: "AI RENDERS", value: "245,000+" },
    { label: "SUPPORTED BIKES", value: "22+ Models" },
    { label: "GENERATE TIME", value: "Under 5s" },
    { label: "ACCURACY RATE", value: "99.8%" },
  ];

  return (
    <div id="hero-section-container" className="relative w-full overflow-hidden">
      {/* 1. Immersive Hero Banner with Glassmorphism */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4">
        {/* Immersive Background Image with gradient masking */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBike}
            alt="Cyberpunk Superbike"
            className="w-full h-full object-cover scale-105 filter brightness-[0.35]"
            referrerPolicy="no-referrer"
          />
          {/* Neon Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#06070a]/40 via-[#06070a]/80 to-[#06070a]" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl w-full mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Tag */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/10 to-cyan-500/10 border border-orange-500/20 rounded-full px-4 py-1.5 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-orange-500 animate-pulse" />
              <span className="text-xs font-semibold text-orange-400 tracking-wider uppercase">Next-Gen Custom Design Studio</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight leading-none">
              Design Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400 drop-shadow-lg">
                Dream Bike with AI
              </span>
            </h1>

            {/* Subtitle */}
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-300 font-medium leading-relaxed">
              Upload your motorcycle photo, let AI automatically identify make and model, and generate stunning custom modifications, performance gains, and instant pricing estimates.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => onNavigateToStudio()}
                className="group relative w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-xl shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Upload Your Bike</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => {
                  // Pass a predefined KTM Duke demo model to start instantly
                  onNavigateToStudio(SUPPORTED_MODELS[3]);
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 active:scale-95 transition-all backdrop-blur-md flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Try Demo Model</span>
                <Flame className="h-4 w-4 text-orange-500" />
              </button>
            </div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-2">
                <p className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">{stat.value}</p>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Motorcycle Showcase Slider */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#06070a] to-[#0c0d12] relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
                Compatible Models &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Spec-Sheets</span>
              </h2>
              <p className="mt-2 text-gray-400 max-w-xl text-sm font-medium">
                Our AI model has been custom trained on high-resolution motorcycle frames, supporting seamless automatic segmentation, parts mapping, and cost analytics.
              </p>
            </div>
            <button
              onClick={onNavigateToGallery}
              className="text-cyan-400 font-bold hover:text-cyan-300 flex items-center space-x-2 transition cursor-pointer text-sm"
            >
              <span>Explore Community Creations</span>
              <Compass className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Nav list */}
            <div className="lg:col-span-4 space-y-2 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
              {SUPPORTED_MODELS.map((model, idx) => (
                <button
                  key={model.id}
                  onClick={() => setActiveModelIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group ${
                    activeModelIndex === idx
                      ? 'bg-gradient-to-r from-orange-500/10 to-transparent border-orange-500 text-white shadow-md'
                      : 'border-white/5 bg-white/[0.01] hover:bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <div>
                    <span className="text-xs uppercase tracking-widest text-orange-400/80 font-bold">{model.brand}</span>
                    <h4 className="text-base font-bold tracking-tight">{model.model}</h4>
                  </div>
                  <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${activeModelIndex === idx ? 'translate-x-1 text-orange-500' : 'text-gray-600 group-hover:translate-x-1 group-hover:text-gray-400'}`} />
                </button>
              ))}
            </div>

            {/* Right Spec Card */}
            <div className="lg:col-span-8">
              <div className="relative rounded-2xl border border-white/10 bg-white/[0.01] p-6 md:p-8 backdrop-blur-md overflow-hidden">
                {/* Glow lights */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-orange-600/5 blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-cyan-500/5 blur-[80px]" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                  {/* Photo with neon reflection */}
                  <div className="relative group rounded-xl overflow-hidden aspect-[4/3] border border-white/10 bg-black/40">
                    <img
                      src={SUPPORTED_MODELS[activeModelIndex].image}
                      alt={SUPPORTED_MODELS[activeModelIndex].model}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-4 left-4 bg-black/70 border border-white/10 backdrop-blur-md px-3 py-1 rounded-md text-xs font-bold text-orange-500">
                      FACTORY BASE SPEC
                    </span>
                  </div>

                  {/* Technical Specs */}
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-orange-500 font-bold">
                        {SUPPORTED_MODELS[activeModelIndex].brand} MOTORCYCLES
                      </span>
                      <h3 className="text-2xl md:text-3xl font-extrabold text-white mt-1 tracking-tight">
                        {SUPPORTED_MODELS[activeModelIndex].model}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">Production Year: {SUPPORTED_MODELS[activeModelIndex].year || 'Recent'}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold">Engine displacement</span>
                        <p className="text-sm font-bold text-white mt-0.5">{SUPPORTED_MODELS[activeModelIndex].specs?.engine}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold">Maximum power</span>
                        <p className="text-sm font-bold text-white mt-0.5">{SUPPORTED_MODELS[activeModelIndex].specs?.power}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold">Maximum torque</span>
                        <p className="text-sm font-bold text-white mt-0.5">{SUPPORTED_MODELS[activeModelIndex].specs?.torque}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold">Wet weight</span>
                        <p className="text-sm font-bold text-white mt-0.5">{SUPPORTED_MODELS[activeModelIndex].specs?.weight}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onNavigateToStudio(SUPPORTED_MODELS[activeModelIndex])}
                      className="w-full py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/10 cursor-pointer"
                    >
                      <Zap className="h-4 w-4" />
                      <span>Start Modifying in Studio</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Highlight pillars (Benefits/AI features) */}
      <section className="py-16 px-4 border-t border-white/5 bg-[#08090d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-orange-500/20 transition-all group">
            <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 mb-4 group-hover:scale-110 transition duration-300">
              <Sparkles className="h-6 w-6 text-orange-500" />
            </div>
            <h4 className="text-lg font-bold text-white">Generative Presets</h4>
            <p className="mt-2 text-sm text-gray-400">
              Apply 1-click styling presets like MotoGP, Stealth Black, Cyberpunk, Batman, or specify a completely unique visual prompt.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-cyan-500/20 transition-all group">
            <div className="h-12 w-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 mb-4 group-hover:scale-110 transition duration-300">
              <Zap className="h-6 w-6 text-cyan-400" />
            </div>
            <h4 className="text-lg font-bold text-white">Instant Spec Analysis</h4>
            <p className="mt-2 text-sm text-gray-400">
              Receive live weight-reduction, power gains, and top-speed estimations dynamically adjusted for your specific custom mods.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-orange-500/20 transition-all group">
            <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 mb-4 group-hover:scale-110 transition duration-300">
              <Shield className="h-6 w-6 text-orange-500" />
            </div>
            <h4 className="text-lg font-bold text-white">Localized Garages</h4>
            <p className="mt-2 text-sm text-gray-400">
              Map and synchronize your digital blueprints directly with custom paint shops and professional custom tuning garages near you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
