import { useState } from 'react';
import { 
  User, Database, Download, Heart, Settings, Bell, CreditCard, 
  Trash2, ExternalLink, Calendar, ShieldCheck, Zap, LogOut, CheckCircle, Package
} from 'lucide-react';
import { UserProfile } from '../types';

interface DashboardProps {
  userProfile: UserProfile;
  onLogout: () => void;
  onDeleteSavedDesign: (id: string) => void;
  onLoadDesignToStudio: (design: any) => void;
}

export default function Dashboard({ userProfile, onLogout, onDeleteSavedDesign, onLoadDesignToStudio }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'designs' | 'downloads' | 'orders' | 'settings'>('designs');
  const [profileName, setProfileName] = useState(userProfile.name);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "AI Mod Render complete!", text: "Your custom Batman edition Pulsar NS200 is fully rendered in 4K resolution.", date: "Today, 10:15 AM", unread: true },
    { id: 2, title: "Credits refilled!", text: "Your daily quota of 5 AI Credits has been successfully reset.", date: "Yesterday, 12:00 AM", unread: false }
  ]);

  const orders = [
    { id: "ORD-98214", item: "Akrapovič Slip-On Carbon Exhaust System", date: "Jul 18, 2026", status: "In Transit", shop: "Apex Precision Tuning" },
    { id: "ORD-97124", item: "Custom Satin Matte Wrap Vinyl Roll", date: "Jul 15, 2026", status: "Delivered", shop: "Stealth Dynamics Wraps" }
  ];

  const handleClearNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div id="dashboard-workspace" className="py-12 px-4 max-w-7xl mx-auto space-y-8">
      
      {/* Upper Grid: Profile Header + Credit Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Profile Card */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.01] p-6 backdrop-blur-md flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
          {/* Backdrop Glows */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-orange-500/5 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-cyan-500/5 blur-2xl" />

          {/* Avatar frame */}
          <div className="h-20 w-20 rounded-full bg-gradient-to-tr from-orange-600 to-amber-400 p-1 shrink-0 relative group">
            <div className="h-full w-full rounded-full bg-[#0c0d12] flex items-center justify-center text-white">
              <User className="h-8 w-8 text-orange-400" />
            </div>
            <span className="absolute bottom-0 right-0 h-5 w-5 bg-emerald-500 border-2 border-[#0c0d12] rounded-full" />
          </div>

          <div className="space-y-2 text-center md:text-left flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="text-2xl font-bold text-white bg-transparent border-b border-transparent hover:border-white/20 focus:border-orange-500 focus:outline-none"
              />
              <span className="inline-block px-3 py-1 text-[10px] font-black uppercase text-orange-400 bg-orange-600/10 border border-orange-500/20 rounded-full w-fit mx-auto md:mx-0">
                {userProfile.plan} Member
              </span>
            </div>
            <p className="text-xs text-gray-500 font-mono">{userProfile.email}</p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-gray-400 pt-2">
              <span className="flex items-center space-x-1">
                <Calendar className="h-4 w-4 text-orange-500" />
                <span>Rider since July 2026</span>
              </span>
              <span className="flex items-center space-x-1">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Verified Account</span>
              </span>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white bg-white/5 border border-white/5 hover:border-white/10 rounded-xl transition flex items-center space-x-2 mt-4 md:mt-0 shrink-0 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* AI Credits Card */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-orange-600/10 to-amber-500/5 p-6 backdrop-blur-md flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-24 w-24 rounded-full bg-orange-500/15 blur-xl" />
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 font-bold uppercase tracking-wider">AI Modification Quota</span>
              <Zap className="h-4.5 w-4.5 text-orange-400 animate-pulse" />
            </div>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white tracking-tight">{userProfile.credits}</span>
              <span className="text-gray-500 font-bold text-xs">/ 100</span>
            </div>
            <p className="text-[10px] text-gray-400 leading-normal">
              Credits reset automatically at 00:00 UTC. Custom 4K upscale requests cost 2 credits each.
            </p>
          </div>

          <button
            onClick={() => alert("Refilling credits... Proceeding to safe checkout mockup.")}
            className="w-full mt-4 py-2.5 rounded-xl bg-orange-600 text-xs font-bold text-white hover:bg-orange-500 shadow-md shadow-orange-600/15 transition cursor-pointer"
          >
            Refill AI Credits
          </button>
        </div>

      </div>

      {/* Main split tab layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left tabs menu */}
        <div className="lg:col-span-3 space-y-1 bg-white/[0.01] border border-white/5 rounded-2xl p-2.5">
          <button
            onClick={() => setActiveTab('designs')}
            className={`w-full text-left p-3 rounded-xl text-xs font-bold transition flex items-center space-x-3 cursor-pointer ${
              activeTab === 'designs' ? 'bg-orange-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Database className="h-4.5 w-4.5" />
            <span>My Saved Designs ({userProfile.savedDesigns.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('downloads')}
            className={`w-full text-left p-3 rounded-xl text-xs font-bold transition flex items-center space-x-3 cursor-pointer ${
              activeTab === 'downloads' ? 'bg-orange-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Download className="h-4.5 w-4.5" />
            <span>Download Log ({userProfile.downloadHistory.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left p-3 rounded-xl text-xs font-bold transition flex items-center space-x-3 cursor-pointer ${
              activeTab === 'orders' ? 'bg-orange-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Package className="h-4.5 w-4.5" />
            <span>Parts Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full text-left p-3 rounded-xl text-xs font-bold transition flex items-center space-x-3 cursor-pointer ${
              activeTab === 'settings' ? 'bg-orange-600 text-white shadow' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className="h-4.5 w-4.5" />
            <span>Rider Settings</span>
          </button>
        </div>

        {/* Right workspace panels */}
        <div className="lg:col-span-9">
          
          {/* Saved Designs Grid */}
          {activeTab === 'designs' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Digital Garage Blueprints</h3>
              {userProfile.savedDesigns.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userProfile.savedDesigns.map((ds) => (
                    <div
                      key={ds.id}
                      className="rounded-xl border border-white/5 bg-white/[0.01] overflow-hidden hover:border-orange-500/20 transition-all flex flex-col justify-between"
                    >
                      <div className="relative aspect-[16/9] bg-black">
                        <img src={ds.imageAfter} alt={ds.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <span className="absolute bottom-3 left-3 bg-black/75 border border-white/5 px-2 py-0.5 rounded text-[9px] text-orange-400 font-bold uppercase">
                          {ds.model}
                        </span>
                      </div>

                      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white line-clamp-1">{ds.title}</h4>
                          <p className="text-[10px] text-gray-500 italic mt-0.5 line-clamp-1">&ldquo;{ds.prompt}&rdquo;</p>
                          <p className="text-[10px] text-gray-500 mt-2">Saved on: {ds.createdAt}</p>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 pt-3">
                          <span className="text-xs font-extrabold text-white">Est: ${ds.costEstimate}</span>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => onDeleteSavedDesign(ds.id)}
                              className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/5 transition"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => onLoadDesignToStudio(ds)}
                              className="px-2.5 py-1.5 rounded-lg bg-orange-600 text-white hover:bg-orange-500 transition-all font-bold text-[10px] flex items-center space-x-1 cursor-pointer"
                            >
                              <ExternalLink className="h-3 w-3" />
                              <span>Tune Bike</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 rounded-xl border border-white/5 bg-white/[0.01]">
                  <p className="text-xs text-gray-500 font-bold">No saved designs inside your locker yet.</p>
                  <p className="text-[10px] text-gray-600 mt-1">Head back to the Modification Studio to render and save blueprints!</p>
                </div>
              )}
            </div>
          )}

          {/* Download History list */}
          {activeTab === 'downloads' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">HD Asset Downloads Log</h3>
              {userProfile.downloadHistory.length > 0 ? (
                <div className="space-y-2">
                  {userProfile.downloadHistory.map((dl) => (
                    <div
                      key={dl.id}
                      className="p-3.5 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/5 transition flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <img src={dl.image} alt={dl.title} className="h-10 w-12 object-cover rounded-md border border-white/10" referrerPolicy="no-referrer" />
                        <div>
                          <h4 className="text-xs font-bold text-white">{dl.title}</h4>
                          <div className="flex items-center space-x-2 text-[10px] text-gray-500 mt-1">
                            <span>Res: {dl.resolution}</span>
                            <span>•</span>
                            <span>{dl.date}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => alert("Re-downloading HD file from cloud storage caches...")}
                        className="p-1.5 rounded bg-white/5 border border-white/5 text-gray-400 hover:text-white"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 rounded-xl border border-white/5 bg-white/[0.01]">
                  <p className="text-xs text-gray-500 font-bold">No download logs recorded.</p>
                </div>
              )}
            </div>
          )}

          {/* Parts Orders List */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Modified Parts Orders Tracking</h3>
              <div className="space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl border border-white/5 bg-white/[0.01] space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-black text-gray-500 uppercase tracking-widest">{order.id}</p>
                        <h4 className="text-sm font-bold text-white mt-1">{order.item}</h4>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${
                        order.status === "In Transit" 
                          ? "bg-amber-600/10 text-amber-400 border-amber-500/20" 
                          : "bg-emerald-600/10 text-emerald-400 border-emerald-500/20"
                      }`}>
                        {order.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-gray-400 pt-2 border-t border-white/[0.02]">
                      <div>
                        <p className="text-[10px] text-gray-500">Fulfilled by:</p>
                        <p className="font-semibold text-gray-300">{order.shop}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500">Placed on:</p>
                        <p className="font-semibold text-gray-300">{order.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings form */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white">Rider Configuration Panel</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Profile configurations saved."); }} className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <label className="block text-xs text-gray-400 uppercase tracking-wider font-bold">Display Name</label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 px-4 text-xs text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Auto-Save Blueprint Drafts</p>
                      <p className="text-[10px] text-gray-500">Enable offline browser auto-save for modification steps.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-white/10 bg-black/40 text-orange-500 focus:ring-0" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Weekly Community Newsletter</p>
                      <p className="text-[10px] text-gray-500">Receive custom wraps, garage discounts, and tuning tips.</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded border-white/10 bg-black/40 text-orange-500 focus:ring-0" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-white">Push Render Notifications</p>
                      <p className="text-[10px] text-gray-500">Alert your device immediately when 4K upscale finishes rendering.</p>
                    </div>
                    <input type="checkbox" className="rounded border-white/10 bg-black/40 text-orange-500 focus:ring-0" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-orange-600 text-xs font-bold text-white hover:bg-orange-500 transition-all cursor-pointer"
                >
                  Save Configurations
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
