import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, User, CreditCard, Sparkles, LayoutDashboard, Sliders, MapPin, Zap } from 'lucide-react';

// Import sub-components
import HeroSection from './components/HeroSection';
import Studio from './components/Studio';
import Gallery from './components/Gallery';
import Shops from './components/Shops';
import Dashboard from './components/Dashboard';
import Pricing from './components/Pricing';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

// Types & Data
import { Motorcycle, UserProfile } from './types';
import { SUPPORTED_MODELS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'studio' | 'gallery' | 'shops' | 'pricing' | 'admin' | 'dashboard'>('home');
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // User Profile state
  const [userProfile, setUserProfile] = useState<UserProfile | null>({
    name: "Priyanshu Singh",
    email: "priyanshusingh4777@gmail.com",
    credits: 85,
    plan: "Free",
    savedDesigns: [],
    downloadHistory: []
  });

  // Smooth scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Auth logins handler
  const handleLoginSuccess = (name: string, email: string) => {
    setUserProfile({
      name,
      email,
      credits: 85,
      plan: "Free",
      savedDesigns: [],
      downloadHistory: []
    });
  };

  const handleLogout = () => {
    setUserProfile(null);
    setActiveTab('home');
  };

  // Saved designs handlers
  const handleSaveDesign = (design: any) => {
    if (!userProfile) {
      setIsAuthModalOpen(true);
      return;
    }
    setUserProfile(prev => {
      if (!prev) return null;
      // Deduplicate if already saved
      if (prev.savedDesigns.some(d => d.id === design.id || d.title === design.title)) return prev;
      return {
        ...prev,
        savedDesigns: [design, ...prev.savedDesigns]
      };
    });
  };

  const handleDeleteSavedDesign = (id: string) => {
    setUserProfile(prev => {
      if (!prev) return null;
      return {
        ...prev,
        savedDesigns: prev.savedDesigns.filter(d => d.id !== id)
      };
    });
  };

  const handleLoadDesignToStudio = (design: any) => {
    // Reconstruct selected bike
    const matchedBike = SUPPORTED_MODELS.find(b => b.model === design.model) || null;
    setSelectedBike(matchedBike);
    setActiveTab('studio');
  };

  const handleUpgradePlan = (plan: 'Free' | 'Pro' | 'Premium') => {
    setUserProfile(prev => {
      if (!prev) return null;
      return {
        ...prev,
        plan: plan,
        credits: plan === 'Premium' ? 100 : plan === 'Pro' ? 60 : 15
      };
    });
  };

  // Direct import from Gallery card
  const handleSelectDesignFromGallery = (image: string, prompt: string) => {
    // Mock a custom motorcycle matching this image/prompt context
    setSelectedBike({
      id: `gallery-import-${Date.now()}`,
      brand: prompt.toLowerCase().includes("yamaha") ? "Yamaha" : prompt.toLowerCase().includes("ktm") ? "KTM" : "Bajaj",
      model: "Custom Variant",
      image: image
    });
    setActiveTab('studio');
  };

  return (
    <div id="bikemod-app-shell" className="min-h-screen bg-[#06070a] text-white flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Dynamic background lighting elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-600/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/5 blur-[120px]" />
      </div>

      {/* Premium Sticky Header Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#06070a]/80 backdrop-blur-md px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <Compass className="h-6 w-6 text-orange-500 transition-transform duration-500 group-hover:rotate-[360deg]" />
            <span className="text-xl font-black tracking-tighter text-white">
              BIKEMOD <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">AI</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'home' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => { setSelectedBike(null); setActiveTab('studio'); }}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'studio' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              AI Studio
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'gallery' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => setActiveTab('shops')}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'shops' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              Tuning Shops
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'pricing' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              Pricing
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3 py-2 rounded-lg text-xs font-bold tracking-wider uppercase transition cursor-pointer ${
                activeTab === 'admin' ? 'text-orange-500 bg-white/5' : 'text-gray-400 hover:text-white'
              }`}
            >
              Admin Panel
            </button>
          </nav>

          {/* Account profile trigger */}
          <div className="flex items-center space-x-2">
            {userProfile ? (
              <div className="flex items-center space-x-3 bg-white/5 border border-white/5 rounded-xl p-1.5 pr-3.5">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="h-8 w-8 rounded-lg bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-400 hover:bg-orange-600 hover:text-white transition cursor-pointer"
                >
                  <LayoutDashboard className="h-4 w-4" />
                </button>
                <div className="hidden sm:block text-left select-none">
                  <p className="text-[10px] font-bold text-white leading-tight">{userProfile.name}</p>
                  <p className="text-[9px] text-gray-500 font-mono mt-0.5">{userProfile.credits} Credits</p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl shadow-md shadow-orange-600/10 active:scale-95 transition cursor-pointer flex items-center space-x-1.5"
              >
                <User className="h-3.5 w-3.5" />
                <span>Rider Access</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Workspace viewport with Framer Motion slide Transitions */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeTab === 'home' && (
              <HeroSection
                onNavigateToStudio={(bike) => {
                  if (bike) setSelectedBike(bike);
                  setActiveTab('studio');
                }}
                onNavigateToGallery={() => setActiveTab('gallery')}
              />
            )}

            {activeTab === 'studio' && (
              <Studio
                initialBike={selectedBike}
                onSaveDesign={handleSaveDesign}
                userPlan={userProfile?.plan || 'Free'}
              />
            )}

            {activeTab === 'gallery' && (
              <Gallery
                onSelectDesignFromGallery={handleSelectDesignFromGallery}
                userPlan={userProfile?.plan || 'Free'}
              />
            )}

            {activeTab === 'shops' && (
              <Shops />
            )}

            {activeTab === 'pricing' && (
              <Pricing
                onUpgrade={handleUpgradePlan}
                currentPlan={userProfile?.plan || 'Free'}
              />
            )}

            {activeTab === 'admin' && (
              <AdminPanel />
            )}

            {activeTab === 'dashboard' && userProfile && (
              <Dashboard
                userProfile={userProfile}
                onLogout={handleLogout}
                onDeleteSavedDesign={handleDeleteSavedDesign}
                onLoadDesignToStudio={handleLoadDesignToStudio}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Bar for mobile responsiveness */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 bg-black/85 border border-white/10 rounded-2xl p-2 backdrop-blur-md flex justify-around text-gray-500 shadow-2xl">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center p-2 rounded-xl transition ${activeTab === 'home' ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
        >
          <Compass className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-1 uppercase">Home</span>
        </button>
        <button 
          onClick={() => { setSelectedBike(null); setActiveTab('studio'); }}
          className={`flex flex-col items-center p-2 rounded-xl transition ${activeTab === 'studio' ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
        >
          <Sliders className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-1 uppercase">Studio</span>
        </button>
        <button 
          onClick={() => setActiveTab('shops')}
          className={`flex flex-col items-center p-2 rounded-xl transition ${activeTab === 'shops' ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
        >
          <MapPin className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-1 uppercase">Shops</span>
        </button>
        <button 
          onClick={() => userProfile ? setActiveTab('dashboard') : setIsAuthModalOpen(true)}
          className={`flex flex-col items-center p-2 rounded-xl transition ${activeTab === 'dashboard' ? 'text-orange-500' : 'text-gray-400 hover:text-white'}`}
        >
          <User className="h-5 w-5" />
          <span className="text-[9px] font-bold mt-1 uppercase">{userProfile ? "Profile" : "Login"}</span>
        </button>
      </div>

      {/* Auth Modal Trigger */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
