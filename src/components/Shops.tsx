import { useState } from 'react';
import { MapPin, Phone, Star, Compass, ArrowUpRight, Search, Activity, Sparkles } from 'lucide-react';
import { CustomShop } from '../types';
import { CUSTOM_SHOPS } from '../data';

export default function Shops() {
  const [selectedShop, setSelectedShop] = useState<CustomShop>(CUSTOM_SHOPS[0]);
  const [filterType, setFilterType] = useState<string>('All');

  const shopTypes = ['All', 'Full Service Garage', 'Custom Paint', 'Performance Tuning', 'Body Kit Specialist'];

  const filteredShops = filterType === 'All' 
    ? CUSTOM_SHOPS 
    : CUSTOM_SHOPS.filter(shop => shop.type === filterType);

  const handleGetDirections = (shop: CustomShop) => {
    alert(`Syncing directions to "${shop.name}" with your navigation device. Route calculated: ${shop.distance}. Estimated travel time: 8 minutes via Speedways Road.`);
  };

  return (
    <div id="shops-workspace" className="py-12 px-4 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
          <MapPin className="h-3 w-3 text-cyan-400" />
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Local Custom Network</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Nearby Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400">Garages</span>
        </h2>
        <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          Locate professional body modification, vinyl wrapping, performance tuning, and custom paint shops synchronized with BikeMod AI blueprints.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-white/5 pb-4">
        {shopTypes.map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              filterType === t
                ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Shop list cards */}
        <div className="lg:col-span-5 space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {filteredShops.map((shop) => (
            <div
              key={shop.id}
              onClick={() => setSelectedShop(shop)}
              className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex gap-4 ${
                selectedShop.id === shop.id
                  ? 'border-cyan-400 bg-cyan-500/[0.03] shadow-md shadow-cyan-500/[0.02]'
                  : 'border-white/5 bg-white/[0.01] hover:bg-white/5'
              }`}
            >
              <img
                src={shop.image}
                alt={shop.name}
                className="w-20 h-20 object-cover rounded-lg shrink-0 border border-white/10"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-sm font-bold text-white truncate">{shop.name}</h4>
                  {shop.isPopular && (
                    <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[8px] font-black uppercase px-1.5 py-0.5 rounded">
                      TOP RATED
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-gray-500 font-bold uppercase">{shop.type}</p>
                <div className="flex items-center space-x-3 text-xs text-gray-400">
                  <div className="flex items-center text-amber-400 font-bold space-x-1">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{shop.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{shop.distance} away</span>
                </div>
                <p className="text-[10px] text-gray-500 truncate mt-1">{shop.address}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Immersive stylized digital navigation map */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="relative rounded-2xl border border-white/10 bg-[#07080c] p-1 overflow-hidden h-[420px] shadow-2xl flex-1">
            
            {/* STYLIZED VECTOR DARK AUTOMOTIVE MAP */}
            <div className="absolute inset-0 bg-[#090b10] z-0 overflow-hidden">
              {/* Fake road grids drawing */}
              <svg className="w-full h-full opacity-30 stroke-gray-800" strokeWidth="1.5">
                {/* Horizontal roads */}
                <line x1="0" y1="50" x2="100%" y2="50" />
                <line x1="0" y1="120" x2="100%" y2="120" />
                <line x1="0" y1="200" x2="100%" y2="200" strokeWidth="2.5" className="stroke-gray-700" />
                <line x1="0" y1="280" x2="100%" y2="280" />
                <line x1="0" y1="350" x2="100%" y2="350" />
                {/* Vertical roads */}
                <line x1="80" y1="0" x2="80" y2="100%" />
                <line x1="180" y1="0" x2="180" y2="100%" strokeWidth="2.5" className="stroke-gray-700" />
                <line x1="280" y1="0" x2="280" y2="100%" />
                <line x1="380" y1="0" x2="380" y2="100%" />
                <line x1="480" y1="0" x2="480" y2="100%" />
                
                {/* Grid blocks representing custom buildings */}
                <rect x="10" y="10" width="60" height="30" fill="#14161f" rx="4" />
                <rect x="90" y="10" width="80" height="100" fill="#14161f" rx="4" />
                <rect x="10" y="60" width="60" height="50" fill="#14161f" rx="4" />
                <rect x="190" y="10" width="180" height="100" fill="#14161f" rx="4" />
                <rect x="190" y="130" width="80" height="60" fill="#14161f" rx="4" />
                
                {/* Simulated GPS Blue Route to selected shop */}
                {selectedShop && (
                  <>
                    <path
                      d="M 180 200 L 180 120 L 280 120 L 280 180"
                      fill="none"
                      stroke="#00ffff"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="4 4"
                      className="animate-[dash_2s_linear_infinite]"
                    />
                    <style>{`
                      @keyframes dash {
                        to {
                          stroke-dashoffset: -20;
                        }
                      }
                    `}</style>
                  </>
                )}
              </svg>

              {/* Pin - My Location */}
              <div 
                className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                style={{ left: '180px', top: '200px' }}
              >
                <span className="absolute h-6 w-6 rounded-full bg-cyan-400/20 animate-ping" />
                <span className="absolute h-3 w-3 rounded-full bg-cyan-400 border border-white" />
              </div>

              {/* Pin - Selected Garage */}
              <div 
                className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
                style={{ left: '280px', top: '180px' }}
              >
                <div className="relative group cursor-pointer flex flex-col items-center">
                  <div className="px-2 py-1 rounded bg-orange-600 border border-orange-500 text-[8px] font-bold text-white mb-1 shadow-lg shadow-orange-500/20 whitespace-nowrap">
                    {selectedShop.name}
                  </div>
                  <MapPin className="h-5 w-5 text-orange-500 filter drop-shadow-md animate-bounce" />
                </div>
              </div>

              {/* Dynamic Map HUD compass overlay */}
              <div className="absolute top-4 right-4 bg-black/85 border border-white/10 rounded-lg p-2.5 backdrop-blur-md flex items-center space-x-3 text-xs text-gray-400 z-10">
                <Compass className="h-4 w-4 text-cyan-400" />
                <div>
                  <p className="font-bold text-white text-[10px] uppercase">GPS POSITION ACTIVE</p>
                  <p className="text-[9px] font-mono mt-0.5 text-cyan-400">18.5204° N, 73.8567° E</p>
                </div>
              </div>

              {/* Live Status indicator */}
              <div className="absolute bottom-4 left-4 bg-black/85 border border-white/10 rounded-lg py-1 px-3 backdrop-blur-md flex items-center space-x-2 text-[10px] font-bold z-10">
                <Activity className="h-3 w-3 text-cyan-400 animate-pulse" />
                <span className="text-white">GPS CALIBRATING</span>
              </div>
            </div>

            {/* Float Shop Card */}
            <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-80 bg-[#0c0d12]/95 border border-white/10 rounded-xl p-4 backdrop-blur-md shadow-2xl z-10 space-y-3">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h4 className="text-sm font-bold text-white">{selectedShop.name}</h4>
                  <p className="text-[9px] text-orange-400 font-extrabold uppercase">{selectedShop.type}</p>
                </div>
                <div className="flex items-center text-amber-400 font-bold text-xs space-x-0.5">
                  <Star className="h-3 w-3 fill-current" />
                  <span>{selectedShop.rating}</span>
                </div>
              </div>

              <div className="text-[11px] text-gray-400 space-y-1">
                <p>{selectedShop.address}</p>
                <p className="font-semibold text-gray-300">Phone: {selectedShop.phone}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleGetDirections(selectedShop)}
                  className="flex-1 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Directions ({selectedShop.distance})</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
                <a
                  href={`tel:${selectedShop.phone}`}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 flex items-center justify-center transition"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
