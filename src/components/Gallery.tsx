import { useState } from 'react';
import { Search, Heart, Share2, Download, Filter, Eye, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';
import { INITIAL_GALLERY } from '../data';

interface GalleryProps {
  onSelectDesignFromGallery: (image: string, prompt: string) => void;
  userPlan: 'Free' | 'Pro' | 'Premium';
}

const CATEGORY_FILTERS = [
  "All", "Sport", "Streetfighter", "Batman", "Adventure", "Stealth", "Cyberpunk", "KTM", "Yamaha", "Bajaj"
];

export default function Gallery({ onSelectDesignFromGallery, userPlan }: GalleryProps) {
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Like handler
  const handleLike = (id: string) => {
    setGallery(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          likes: item.liked ? item.likes - 1 : item.likes + 1,
          liked: !item.liked
        };
      }
      return item;
    }));
  };

  const handleShare = (title: string) => {
    alert(`Link copied! Share "${title}" on your Instagram story to showcase your AI build!`);
  };

  const handleDownload = (item: GalleryItem) => {
    if (userPlan === 'Free') {
      alert(`Downloading "${item.title}" in standard definition with a BikeMod AI watermark. Upgrade to PRO or PREMIUM for 4K resolutions and ad-free access!`);
    } else {
      alert(`Downloading HD 4K source asset for "${item.title}"! File size: 14.5MB.`);
    }
  };

  // Filter logic
  const filteredGallery = gallery.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.prompt.toLowerCase().includes(searchQuery.toLowerCase());
                          
    if (activeCategory === 'All') return matchesSearch;
    
    // Tag matching
    const catLower = activeCategory.toLowerCase();
    const matchesCat = item.category.toLowerCase().includes(catLower) || 
                       item.model.toLowerCase().includes(catLower) || 
                       item.title.toLowerCase().includes(catLower);
                       
    return matchesSearch && matchesCat;
  });

  return (
    <div id="gallery-workspace" className="py-12 px-4 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
          <Sparkles className="h-3 w-3 text-orange-500" />
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Rider Showcase</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          AI Modification <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Gallery</span>
        </h2>
        <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          Explore and inspect hundreds of beautiful custom modifications designed by our community riders using generative prompt engines.
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/[0.01] border border-white/5 rounded-2xl p-4 backdrop-blur-md">
        
        {/* Category lists */}
        <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <Filter className="h-4 w-4 text-gray-500 hidden sm:block shrink-0 mr-1" />
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/10'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 pointer-events-none">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by bike model or tag..."
            className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
          />
        </div>

      </div>

      {/* Grid cards */}
      {filteredGallery.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.01] overflow-hidden backdrop-blur-md hover:border-orange-500/20 hover:shadow-xl hover:shadow-orange-500/[0.02] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo section */}
              <div className="relative aspect-[4/3] bg-black overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Author overlay */}
                <div className="absolute top-3 left-3 z-10 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] text-gray-300 font-bold border border-white/5">
                  by @{item.author}
                </div>

                {/* Inspect Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 z-20">
                  <button
                    onClick={() => onSelectDesignFromGallery(item.image, item.prompt)}
                    className="p-2.5 rounded-xl bg-orange-600 text-white hover:bg-orange-500 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 shadow-lg shadow-orange-600/30 font-bold text-xs flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Import to Studio</span>
                  </button>
                </div>
              </div>

              {/* Title & Info */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-orange-400 font-extrabold uppercase tracking-widest">{item.model}</span>
                    <span className="text-gray-500 font-semibold uppercase">{item.category}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1 tracking-tight line-clamp-1">{item.title}</h4>
                  <p className="text-[10px] text-gray-500 mt-1 italic line-clamp-2 leading-relaxed">
                    &ldquo;{item.prompt}&rdquo;
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <button
                    onClick={() => handleLike(item.id)}
                    className={`flex items-center space-x-1.5 text-xs font-semibold transition cursor-pointer ${
                      item.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-400'
                    }`}
                  >
                    <Heart className={`h-4.5 w-4.5 ${item.liked ? 'fill-current' : ''}`} />
                    <span>{item.likes}</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleShare(item.title)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDownload(item)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 rounded-2xl border border-white/5 bg-white/[0.01]">
          <p className="text-sm text-gray-500 font-bold">No designs found matching search criteria.</p>
          <button 
            onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
            className="text-orange-400 font-bold text-xs mt-2 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

    </div>
  );
}
