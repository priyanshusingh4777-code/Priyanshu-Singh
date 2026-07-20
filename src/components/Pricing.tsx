import { Check, Sparkles, ShieldCheck, Zap } from 'lucide-react';

interface PricingProps {
  onUpgrade: (plan: 'Free' | 'Pro' | 'Premium') => void;
  currentPlan: 'Free' | 'Pro' | 'Premium';
}

export default function Pricing({ onUpgrade, currentPlan }: PricingProps) {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for casual riders exploring digital mockups.",
      features: [
        "5 AI custom generations / day",
        "Standard-definition downloads",
        "BikeMod AI watermarks applied",
        "Public design gallery lockers",
        "Standard parts cost estimations"
      ],
      isPopular: false,
      btnText: "Active Plan",
      color: "border-white/5 bg-white/[0.01]"
    },
    {
      name: "Pro",
      price: "$19",
      period: "/month",
      description: "Designed for tuning enthusiasts and visual riders.",
      features: [
        "Unlimited AI custom generations",
        "High-definition crystal downloads",
        "Watermarks completely removed",
        "Private blueprints gallery option",
        "Priority AI render processing queue",
        "24/7 AI tuning consultant chat"
      ],
      isPopular: true,
      btnText: "Upgrade to Pro",
      color: "border-orange-500/50 bg-[#0d0c15]"
    },
    {
      name: "Premium",
      price: "$49",
      period: "/month",
      description: "Comprehensive package for professional garage studios.",
      features: [
        "Everything in Pro included",
        "Surgical 4K ultra-res rendering",
        "Augmented Reality (AR) mobile previews",
        "Full interactive 3D motorcycle viewer",
        "Unlimited saved lockers & downloads",
        "API access for commercial shops"
      ],
      isPopular: false,
      btnText: "Upgrade to Premium",
      color: "border-cyan-500/30 bg-[#070d14]"
    }
  ];

  return (
    <div id="pricing-workspace" className="py-12 px-4 max-w-7xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
          <Zap className="h-3 w-3 text-orange-500" />
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest font-mono">PRO ACCESS PLANS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Tuning Quota</span>
        </h2>
        <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          Unlock unlimited high-fidelity design generation, private galleries, watermarks removal, and 4K upscaling tools.
        </p>
      </div>

      {/* Plans Split Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto pt-6">
        {plans.map((p) => {
          const isActive = currentPlan === p.name;
          return (
            <div
              key={p.name}
              className={`rounded-2xl border p-6 md:p-8 flex flex-col justify-between relative backdrop-blur-md overflow-hidden transition-all duration-300 ${p.color} ${
                p.isPopular ? 'scale-105 shadow-xl shadow-orange-500/[0.03]' : ''
              }`}
            >
              {/* Highlight background elements */}
              {p.isPopular && (
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-orange-600/10 blur-2xl pointer-events-none" />
              )}
              {p.name === "Premium" && (
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none" />
              )}

              {/* Tag - Popular */}
              {p.isPopular && (
                <span className="absolute top-4 right-4 bg-orange-600 text-white font-extrabold text-[8px] uppercase px-2 py-0.5 rounded-full tracking-wider shadow-lg shadow-orange-600/20">
                  MOST POPULAR
                </span>
              )}

              <div className="space-y-6">
                {/* Header info */}
                <div>
                  <h4 className="text-lg font-bold text-white tracking-tight">{p.name}</h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-snug">{p.description}</p>
                </div>

                {/* Pricing values */}
                <div className="flex items-baseline space-x-1 border-b border-white/5 pb-4">
                  <span className="text-4xl font-extrabold text-white tracking-tight">{p.price}</span>
                  {p.period && <span className="text-xs text-gray-500 font-bold">{p.period}</span>}
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs text-gray-400">
                  {p.features.map((f, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <Check className={`h-4 w-4 shrink-0 mt-0.5 ${p.isPopular ? 'text-orange-500' : p.name === 'Premium' ? 'text-cyan-400' : 'text-gray-500'}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action upgrade button */}
              <button
                disabled={isActive}
                onClick={() => {
                  onUpgrade(p.name as 'Free' | 'Pro' | 'Premium');
                  alert(`Upgraded successfully! You are now subscribed to the ${p.name} Plan. Full features unlocked!`);
                }}
                className={`w-full mt-8 py-3 rounded-xl font-bold text-xs tracking-wide transition-all duration-300 cursor-pointer flex items-center justify-center space-x-1.5 ${
                  isActive
                    ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 shadow-none'
                    : p.isPopular
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white shadow-lg shadow-orange-600/20'
                    : p.name === "Premium"
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-500 hover:from-cyan-500 hover:to-teal-400 text-white shadow-lg shadow-cyan-600/20'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                }`}
              >
                {isActive ? (
                  <>
                    <ShieldCheck className="h-4 w-4" />
                    <span>ACTIVE PLAN</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>{p.btnText.toUpperCase()}</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
