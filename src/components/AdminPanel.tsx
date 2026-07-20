import { useState } from 'react';
import { 
  Users, Zap, DollarSign, Image, Check, X, ShieldAlert,
  ArrowUpRight, Edit3, Settings, Plus, BarChart3, TrendingUp
} from 'lucide-react';

export default function AdminPanel() {
  const [users, setUsers] = useState([
    { id: 1, email: "priyanshusingh4777@gmail.com", plan: "Premium", credits: 85, status: "Active" },
    { id: 2, email: "john_rider@gmail.com", plan: "Pro", credits: 42, status: "Active" },
    { id: 3, email: "scooter_mod@yahoo.com", plan: "Free", credits: 2, status: "Active" }
  ]);

  const [pendingDesigns, setPendingDesigns] = useState([
    { id: "p-1", title: "Yamaha R15 MotoGP Custom Spec", model: "R15 V4", author: "RiderX_99", preview: "https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&q=80&w=300" },
    { id: "p-2", title: "KTM Duke 390 Neon Orange Trellis", model: "Duke 390", author: "KTM_Boss", preview: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=300" }
  ]);

  const [revenueData] = useState([
    { month: "Jan", sales: 8500 },
    { month: "Feb", sales: 9400 },
    { month: "Mar", sales: 11200 },
    { month: "Apr", sales: 10800 },
    { month: "May", sales: 12450 },
    { month: "Jun", sales: 14200 }
  ]);

  const handleApprove = (id: string, title: string) => {
    setPendingDesigns(prev => prev.filter(item => item.id !== id));
    alert(`"${title}" has been approved and published to the public showcase gallery!`);
  };

  const handleDecline = (id: string) => {
    setPendingDesigns(prev => prev.filter(item => item.id !== id));
    alert(`Design concept rejected and archived.`);
  };

  const handleAddCredits = (userId: number) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        alert(`Added +50 AI credits successfully to ${u.email}!`);
        return { ...u, credits: u.credits + 50 };
      }
      return u;
    }));
  };

  // SVG Area/Line Chart coordinates calculation
  const maxVal = 16000;
  const chartHeight = 120;
  const chartWidth = 500;
  const points = revenueData.map((d, idx) => {
    const x = (idx / (revenueData.length - 1)) * chartWidth;
    const y = chartHeight - (d.sales / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(" ");

  const fillPoints = `0,${chartHeight} ${points} ${chartWidth},${chartHeight}`;

  return (
    <div id="admin-workspace" className="py-12 px-4 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="space-y-2 text-center md:text-left">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Control Panel</span>
        </h2>
        <p className="text-sm text-gray-400">Monitor custom user registrations, credit transactions, pending designs, and financial dashboards.</p>
      </div>

      {/* KPI stats blocks */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] space-y-2">
          <div className="flex justify-between items-center text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Users</span>
            <Users className="h-4.5 w-4.5 text-cyan-400" />
          </div>
          <p className="text-2xl md:text-3xl font-black text-white">1,245</p>
          <p className="text-[10px] text-emerald-400 flex items-center space-x-1">
            <TrendingUp className="h-3 w-3" />
            <span>+12.4% this month</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] space-y-2">
          <div className="flex justify-between items-center text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">AI Generations</span>
            <Zap className="h-4.5 w-4.5 text-orange-500" />
          </div>
          <p className="text-2xl md:text-3xl font-black text-white">24,512</p>
          <p className="text-[10px] text-orange-400">Total upscales processed</p>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] space-y-2">
          <div className="flex justify-between items-center text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">MRR Revenue</span>
            <DollarSign className="h-4.5 w-4.5 text-emerald-400" />
          </div>
          <p className="text-2xl md:text-3xl font-black text-white">$12,450</p>
          <p className="text-[10px] text-emerald-400 flex items-center space-x-1">
            <TrendingUp className="h-3 w-3" />
            <span>+$1,450 recurring</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] space-y-2">
          <div className="flex justify-between items-center text-gray-500">
            <span className="text-xs font-bold uppercase tracking-wider">Pending Approvals</span>
            <Image className="h-4.5 w-4.5 text-amber-500" />
          </div>
          <p className="text-2xl md:text-3xl font-black text-white">{pendingDesigns.length}</p>
          <p className="text-[10px] text-amber-400">Awaiting showcase queue</p>
        </div>
      </div>

      {/* Analytics charts split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Beautiful custom SVG revenue chart */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.01] p-6 backdrop-blur-md space-y-6 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Monthly Revenue Analytics</h3>
              <p className="text-[10px] text-gray-500">Subscriptions &amp; custom credit refills sales</p>
            </div>
            <BarChart3 className="h-5 w-5 text-gray-500" />
          </div>

          {/* SVG Area Line Chart */}
          <div className="relative w-full h-32">
            <svg className="w-full h-full" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
              {/* Grid lines */}
              <line x1="0" y1="30" x2={chartWidth} y2="30" className="stroke-white/[0.02]" strokeDasharray="2 2" />
              <line x1="0" y1="60" x2={chartWidth} y2="60" className="stroke-white/[0.02]" strokeDasharray="2 2" />
              <line x1="0" y1="90" x2={chartWidth} y2="90" className="stroke-white/[0.02]" strokeDasharray="2 2" />

              {/* Area Fill */}
              <polygon points={fillPoints} className="fill-orange-600/10" />

              {/* Line */}
              <polyline points={points} fill="none" className="stroke-orange-500" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* X Axis labels */}
          <div className="flex justify-between text-[10px] font-mono text-gray-500 font-bold border-t border-white/5 pt-2">
            {revenueData.map((d) => (
              <span key={d.month}>{d.month} (${d.sales / 1000}k)</span>
            ))}
          </div>
        </div>

        {/* Right: Moderator Queue pending creations */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.01] p-6 backdrop-blur-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Moderator Designs Queue</h3>
            <span className="px-2 py-0.5 rounded text-[9px] font-black bg-amber-500/15 text-amber-400 border border-amber-500/10">PENDING APPROVED</span>
          </div>

          {pendingDesigns.length > 0 ? (
            <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
              {pendingDesigns.map((p) => (
                <div key={p.id} className="p-2.5 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-between gap-3">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <img src={p.preview} alt={p.title} className="h-10 w-12 object-cover rounded-md border border-white/10 shrink-0" referrerPolicy="no-referrer" />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">{p.title}</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">by @{p.author} • {p.model}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    <button
                      onClick={() => handleDecline(p.id)}
                      className="p-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleApprove(p.id, p.title)}
                      className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white transition cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-xs text-gray-500">
              <p>Showcase moderator queue is empty! All designs approved.</p>
            </div>
          )}
        </div>

      </div>

      {/* Bottom Grid: Users database */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.01] p-6 backdrop-blur-md space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Registered Riders Database</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-[10px] text-gray-500 uppercase font-black tracking-widest">
                <th className="pb-3">Rider Email</th>
                <th className="pb-3">Subscription</th>
                <th className="pb-3">Credits Left</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs">
              {users.map((user) => (
                <tr key={user.id} className="text-gray-300">
                  <td className="py-3 font-semibold text-white">{user.email}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      user.plan === "Premium" 
                        ? "bg-cyan-500/15 text-cyan-400 border border-cyan-500/10" 
                        : user.plan === "Pro" 
                        ? "bg-orange-500/15 text-orange-400 border border-orange-500/10" 
                        : "bg-white/5 text-gray-400 border border-white/5"
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="py-3 font-mono font-bold">{user.credits} CR</td>
                  <td className="py-3 text-emerald-400 font-bold">● {user.status}</td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => handleAddCredits(user.id)}
                      className="px-2.5 py-1 rounded bg-orange-600/10 border border-orange-500/20 text-[10px] font-black text-orange-400 hover:bg-orange-600 hover:text-white transition cursor-pointer"
                    >
                      +50 CR
                    </button>
                    <button
                      onClick={() => alert(`Suspended user ${user.email} from the network.`)}
                      className="px-2.5 py-1 rounded bg-red-500/10 border border-red-500/20 text-[10px] font-black text-red-400 hover:bg-red-500 hover:text-white transition cursor-pointer"
                    >
                      Suspend
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
