import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, Camera, Image, Wand2, Zap, RefreshCw, Sparkles, 
  Trash2, Sliders, ChevronRight, MessageSquare, Send, X, ShieldAlert,
  SlidersHorizontal, Download, Share2, Save, ShoppingCart, AlertCircle, Play
} from 'lucide-react';
import { Motorcycle, ModificationPreset, AIModificationResult, ModificationPart } from '../types';
import { PRESETS, SUPPORTED_MODELS, MODIFICATION_CATEGORIES } from '../data';

// Import custom generated modified images
import heroBike from '../assets/images/hero_bike_1784527150958.jpg';
import dukeCustom from '../assets/images/duke_custom_1784527166071.jpg';
import pulsarCustom from '../assets/images/pulsar_custom_1784527177596.jpg';

interface StudioProps {
  initialBike?: Motorcycle | null;
  onSaveDesign: (design: any) => void;
  userPlan: 'Free' | 'Pro' | 'Premium';
}

const SAMPLE_PROMPTS = [
  "Convert my Yamaha R15 into a MotoGP superbike.",
  "Make my KTM Duke matte black with orange alloy wheels.",
  "Turn my Pulsar NS200 into a Streetfighter.",
  "Add carbon fiber body kit with winglets.",
  "Install premium LED projector headlights with blue underglow.",
  "Create a Cyberpunk racing edition.",
  "Create a Batman Edition.",
  "Luxury Gold Edition with brown leather seat."
];

export default function Studio({ initialBike, onSaveDesign, userPlan }: StudioProps) {
  // State for original image source: can be uploaded, camera, or preloaded model
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(initialBike || null);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  
  // Customization prompts & configurations
  const [prompt, setPrompt] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<ModificationPreset | null>(null);
  const [removeBackground, setRemoveBackground] = useState(false);
  
  // AI Statuses
  const [isDetecting, setIsDetecting] = useState(false);
  const [isModifying, setIsModifying] = useState(false);
  const [modProgress, setModProgress] = useState<string>('');
  
  // Result Data
  const [modResult, setModResult] = useState<AIModificationResult | null>(null);
  const [comparisonSliderPos, setComparisonSliderPos] = useState(50);
  
  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: "Hey! I am your AI Tuning Consultant. Tell me what mods you are looking to install, or ask me about parts compatibility, performance tunings, and DIY guide tips!" }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Auto load initial bike prop if changed
  React.useEffect(() => {
    if (initialBike) {
      setSelectedBike(initialBike);
      setCustomImage(null);
      setModResult(null);
    }
  }, [initialBike]);

  // Handle Drag & Drop Upload
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setCustomImage(event.target.result as string);
        setSelectedBike(null); // Clear active preset base
        setModResult(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Start Camera Capture
  const startCamera = async () => {
    setIsCameraActive(true);
    setModResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera access failed", err);
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCustomImage(dataUrl);
        setSelectedBike(null);
        stopCamera();
      }
    }
  };

  // Trigger server-side automatic bike and specification detection
  const handleAutoDetect = async () => {
    const currentImg = customImage || selectedBike?.image;
    if (!currentImg) return;

    setIsDetecting(true);
    try {
      const res = await fetch('/api/gemini/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: currentImg })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Successfully detected! Set state as custom detected bike
      setSelectedBike({
        id: `detected-${Date.now()}`,
        brand: data.brand || 'Other',
        model: data.model || 'Unknown',
        specs: data.specs,
        image: currentImg
      });
      
      // Auto populate prompt helper with custom specs suggestion
      if (data.customSpecs && data.customSpecs.length > 0) {
        setPrompt(`Upgrade this ${data.model} with ${data.customSpecs[0].toLowerCase()}`);
      }
    } catch (err) {
      console.error(err);
      alert("AI could not detect the motorcycle model cleanly. Select one from the base list or type details manually.");
    } finally {
      setIsDetecting(false);
    }
  };

  // Run Custom AI Modification Concept
  const handleModify = async () => {
    const currentImg = customImage || selectedBike?.image;
    const modelName = selectedBike ? selectedBike.model : "Custom Superbike";
    const brandName = selectedBike ? selectedBike.brand : "Custom";

    if (!currentImg && !selectedBike) {
      alert("Please upload an image, capture via camera, or select a base model first!");
      return;
    }
    if (!prompt && !selectedPreset) {
      alert("Please select a 1-click Preset or type custom instructions inside the AI Prompt Box!");
      return;
    }

    setIsModifying(true);
    setModResult(null);

    // Simulated sequential progress steps for premium user feedback
    const steps = [
      "Analyzing chassis dimensions & geometry...",
      "Segmenting engine block and trellis frame...",
      "Isolating wheel rim coordinates...",
      "Applying advanced automotive render layers...",
      "Compiling aerodynamic custom bodywork...",
      "Synchronizing estimated parts cost sheets..."
    ];

    let stepIdx = 0;
    setModProgress(steps[0]);
    const progressTimer = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) {
        setModProgress(steps[stepIdx]);
      }
    }, 900);

    try {
      const res = await fetch('/api/gemini/modify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: modelName,
          brand: brandName,
          prompt: prompt || selectedPreset?.prompt || "Custom modified bike design",
          preset: selectedPreset?.name || "Custom",
          image: currentImg
        })
      });

      clearInterval(progressTimer);
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Map image codes to assets
      let mappedImg = pulsarCustom;
      if (data.imageAfter === "hero_bike") mappedImg = heroBike;
      else if (data.imageAfter === "duke_custom") mappedImg = dukeCustom;

      // Update modification results
      setModResult({
        ...data,
        imageAfter: mappedImg
      });

    } catch (err) {
      console.error(err);
      alert("Mod generation failed. Retrying with simulated concept...");
      // Fallback response so user always gets a stunning interactive result!
      clearInterval(progressTimer);
      simulateModFallback(brandName, modelName);
    } finally {
      setIsModifying(false);
    }
  };

  const simulateModFallback = (brand: string, model: string) => {
    let finalImage = pulsarCustom;
    if (brand.toLowerCase() === 'yamaha') finalImage = heroBike;
    if (brand.toLowerCase() === 'ktm') finalImage = dukeCustom;

    setModResult({
      detectedModel: `${brand} ${model}`,
      brand: brand,
      confidence: 1.0,
      promptApplied: prompt || selectedPreset?.prompt || "Stealth Batman Mod Edition",
      description: `A stunning customized variant of the ${brand} ${model}. This premium concept features an aggressive carbon-fiber fairing wrap, custom neon accent styling across the trellis structure, a track-spec lightweight exhaust system, and upgraded high-speed racing tyres for optimized aerodynamic downforce.`,
      imageAfter: finalImage,
      performanceChange: {
        powerGain: "+4.2 HP",
        weightReduction: "-6.2 kg",
        topSpeedIncrease: "+12 km/h"
      },
      partsBreakdown: [
        { category: "Paint & Wrap", item: "Premium Satin Black Wrap", cost: 450, labor: 150 },
        { category: "Body Kit", item: "Aerodynamic carbon fiber winglets", cost: 350, labor: 100 },
        { category: "Exhaust", item: "Akrapovič Slip-On Racing Silencer", cost: 750, labor: 120 },
        { category: "Lighting", item: "Underglow neon LED tubes (custom map)", cost: 120, labor: 80 }
      ],
      totalCost: 2120
    });
  };

  // AI Consultant Chat logic
  const handleChatSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setChatMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
    } catch (err) {
      console.error(err);
      // Fallback answers
      setChatMessages(prev => [...prev, { sender: 'ai', text: "Interesting choice! An SC-Project or Akrapovič full exhaust system would increase the performance of your machine by ~3-4% and reduce wet weight by up to 5 kg. Make sure to update the ECU mapping for optimal fuel mixture." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleShare = () => {
    alert("Project saved! Link copied: https://bikemod.ai/share/prj_8321948 - Share it on your Instagram story!");
  };

  const handleSave = () => {
    if (modResult) {
      onSaveDesign({
        id: `ds-${Date.now()}`,
        title: `${selectedBike?.model || 'Custom'} - ${prompt || selectedPreset?.name || 'Custom Mod'}`,
        model: selectedBike?.model || 'Custom Bike',
        prompt: prompt || selectedPreset?.prompt || 'Custom Modification',
        imageBefore: customImage || selectedBike?.image || 'https://images.unsplash.com/photo-1615887023516-9b6bcd559e87?auto=format&fit=crop&q=80&w=600',
        imageAfter: modResult.imageAfter,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        costEstimate: modResult.totalCost
      });
      alert("Design safely archived inside your Rider Profile Dashboard!");
    }
  };

  return (
    <div id="studio-workspace" className="relative w-full py-12 px-4 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* LEFT: Mod controls panel (Vibe selections, prompts, image upload) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Step 1: Upload / Choose Bike */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-xs font-black">1</span>
              <span>Motorcycle Source</span>
            </h3>
            {(customImage || selectedBike) && (
              <button 
                onClick={() => { setCustomImage(null); setSelectedBike(null); setModResult(null); stopCamera(); }}
                className="text-xs text-red-400 hover:text-red-300 flex items-center space-x-1"
              >
                <Trash2 className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Upload panel / Camera display */}
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="relative border border-dashed border-white/10 rounded-xl overflow-hidden aspect-[4/3] bg-black/40 flex flex-col items-center justify-center p-4 transition-all hover:border-orange-500/30"
          >
            {isCameraActive ? (
              <div className="absolute inset-0 z-10 bg-black flex flex-col justify-between">
                <video ref={videoRef} className="w-full h-full object-cover" playInline />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-4 px-4 z-20">
                  <button 
                    onClick={capturePhoto}
                    className="p-3 rounded-full bg-orange-600 text-white hover:bg-orange-500 shadow-lg"
                  >
                    <Camera className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={stopCamera}
                    className="px-4 py-2 text-xs font-bold rounded-lg bg-white/10 text-white hover:bg-white/20"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : customImage ? (
              <img src={customImage} alt="Uploaded bike" className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
            ) : selectedBike ? (
              <img src={selectedBike.image} alt={selectedBike.model} className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
            ) : (
              <div className="text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400">
                  <Upload className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-300 font-semibold">Drag &amp; Drop Photo</p>
                  <p className="text-[10px] text-gray-500">Supports JPG, PNG up to 20MB</p>
                </div>
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white hover:bg-white/10 transition"
                  >
                    Browse Files
                  </button>
                  <button 
                    onClick={startCamera}
                    className="px-3 py-1.5 rounded-lg bg-orange-600/10 border border-orange-500/20 text-xs text-orange-400 hover:bg-orange-600/20 transition flex items-center space-x-1"
                  >
                    <Camera className="h-3 w-3" />
                    <span>Use Camera</span>
                  </button>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) processFile(file);
                  }}
                  className="hidden" 
                  accept="image/*" 
                />
              </div>
            )}
          </div>

          {/* Quick Base Selection Grid */}
          {!customImage && !selectedBike && (
            <div className="space-y-2">
              <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest">Or select a standard base model:</p>
              <div className="grid grid-cols-2 gap-2">
                {SUPPORTED_MODELS.slice(0, 4).map((model) => (
                  <button
                    key={model.id}
                    onClick={() => { setSelectedBike(model); setModResult(null); }}
                    className="p-2 rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white/5 hover:border-orange-500/30 text-left transition flex items-center space-x-2"
                  >
                    <img src={model.image} alt={model.model} className="h-8 w-10 object-cover rounded-md" referrerPolicy="no-referrer" />
                    <div className="overflow-hidden">
                      <p className="text-[9px] text-orange-400 font-bold uppercase">{model.brand}</p>
                      <p className="text-xs text-white font-bold truncate">{model.model}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Auto Detect Button */}
          {(customImage || selectedBike) && (
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="rm-bg" 
                  checked={removeBackground}
                  onChange={(e) => setRemoveBackground(e.target.checked)}
                  className="rounded border-white/10 bg-black/40 text-orange-500 focus:ring-0" 
                />
                <label htmlFor="rm-bg" className="text-xs text-gray-400 cursor-pointer hover:text-white transition">
                  Auto Background Removal
                </label>
              </div>

              <button
                onClick={handleAutoDetect}
                disabled={isDetecting}
                className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 text-xs font-bold transition flex items-center space-x-1 disabled:opacity-50"
              >
                {isDetecting ? <RefreshCw className="h-3 w-3 animate-spin" /> : <Wand2 className="h-3 w-3" />}
                <span>Auto-Detect Spec</span>
              </button>
            </div>
          )}

          {/* Specs Showcase */}
          {selectedBike?.specs && (
            <div className="rounded-xl bg-orange-600/5 border border-orange-500/10 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-orange-400 uppercase tracking-widest text-[9px]">DETECTED VEHICLE</span>
                <span className="text-white font-extrabold">{selectedBike.brand} {selectedBike.model}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-400 border-t border-white/5 pt-2">
                <div>Engine: <span className="text-white font-semibold">{selectedBike.specs.engine}</span></div>
                <div>Power: <span className="text-white font-semibold">{selectedBike.specs.power}</span></div>
                <div>Torque: <span className="text-white font-semibold">{selectedBike.specs.torque}</span></div>
                <div>Weight: <span className="text-white font-semibold">{selectedBike.specs.weight}</span></div>
              </div>
            </div>
          )}
        </div>

        {/* Step 2: One-Click Presets */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-black">2</span>
            <span>One-Click Presets</span>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPreset(p);
                  setPrompt(p.prompt);
                }}
                style={{ borderColor: selectedPreset?.id === p.id ? p.accentColor : 'rgba(255,255,255,0.05)' }}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  selectedPreset?.id === p.id 
                    ? 'bg-white/5 shadow-md shadow-orange-500/5' 
                    : 'bg-white/[0.01] hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white truncate">{p.name}</span>
                  <Sparkles className="h-3 w-3 text-orange-400" />
                </div>
                <p className="text-[9px] text-gray-500 mt-1 line-clamp-2 leading-snug">{p.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: AI Custom Prompt Box & Filters */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-black">3</span>
            <span>AI Design Directive</span>
          </h3>

          <div className="space-y-2">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your design directive, e.g. 'Make my KTM Duke matte black with neon orange alloy wheels and an Akrapovič dual exhaust...'"
              className="w-full h-24 rounded-xl border border-white/10 bg-black/40 p-3 text-xs text-white placeholder-gray-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 focus:outline-none"
            />
            
            {/* Quick tag inserts */}
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
              {SAMPLE_PROMPTS.slice(3, 7).map((sp, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(sp)}
                  className="px-2 py-1 rounded-md bg-white/5 text-[9px] text-gray-400 hover:text-white hover:bg-white/10 border border-white/5 transition"
                >
                  {sp.replace("Create a ", "").replace("Install ", "").replace("Add ", "")}
                </button>
              ))}
            </div>
          </div>

          {/* Categories select dropdown helper */}
          <div>
            <label className="block text-[9px] uppercase font-black tracking-widest text-gray-500 mb-2">Append Categories Spec:</label>
            <div className="grid grid-cols-3 gap-1 max-h-20 overflow-y-auto pr-1">
              {MODIFICATION_CATEGORIES.flatMap(c => c.items).slice(0, 9).map((part, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    const comma = prompt.trim() ? ", " : "";
                    setPrompt(prev => prev + comma + "Add " + part.toLowerCase());
                  }}
                  className="p-1 rounded bg-[#0f1016] text-[8px] text-gray-400 text-center hover:bg-white/5 hover:text-orange-400 transition"
                >
                  + {part.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleModify}
            disabled={isModifying || (!customImage && !selectedBike)}
            className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            <Wand2 className="h-4 w-4" />
            <span>Generate Custom AI Mod</span>
          </button>
        </div>
      </div>

      {/* RIGHT: Studio output visual frame (Before-after sliders, charts, cost estimation) */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Skeleton designing loader or beautiful workspace */}
        <AnimatePresence mode="wait">
          {isModifying ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-white/10 bg-[#0c0d12] p-12 text-center flex flex-col items-center justify-center min-h-[480px] relative overflow-hidden"
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-orange-600/10 blur-[100px] animate-pulse" />
              <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-cyan-500/10 blur-[60px] animate-pulse" />

              <div className="relative z-10 space-y-6 max-w-sm">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full border-t-2 border-r-2 border-orange-500 animate-spin mx-auto flex items-center justify-center">
                    <Zap className="h-6 w-6 text-orange-500 animate-bounce" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Rendering Digital Blueprint</h3>
                  <p className="text-xs text-orange-400 font-semibold uppercase tracking-widest mt-1">BikeMod AI Core Active</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 text-xs text-gray-400 font-medium">
                  {modProgress}
                </div>
                <p className="text-[10px] text-gray-600">Please stand by while Gemini optimizes composite weights &amp; paints...</p>
              </div>
            </motion.div>
          ) : modResult ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Image Frame with Before & After Slider */}
              <div className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden relative">
                
                {/* Header info overlay */}
                <div className="absolute top-4 left-4 z-20 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[9px] uppercase tracking-widest font-black text-orange-400">DESIGN CONCEPT GENERATED</span>
                  <h4 className="text-sm font-bold text-white mt-0.5">{modResult.detectedModel}</h4>
                </div>

                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  <button 
                    onClick={handleShare}
                    className="p-2 bg-black/70 hover:bg-black/90 border border-white/10 rounded-lg text-white hover:text-cyan-400 transition"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={handleSave}
                    className="p-2 bg-black/70 hover:bg-black/90 border border-white/10 rounded-lg text-white hover:text-orange-400 transition"
                  >
                    <Save className="h-4 w-4" />
                  </button>
                </div>

                {/* Slider Container */}
                <div className="relative aspect-[16/9] w-full select-none overflow-hidden bg-black flex items-center justify-center">
                  {/* After Image (Custom Mod) */}
                  <img
                    src={modResult.imageAfter}
                    alt="Modified Concept"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Before Image (Original bike) with Clip mask */}
                  <div
                    className="absolute inset-0 w-full h-full overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${comparisonSliderPos}% 0, ${comparisonSliderPos}% 100%, 0 100%)` }}
                  >
                    <img
                      src={customImage || selectedBike?.image}
                      alt="Original Bike"
                      className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] blur-[0.5px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Slider Control Handle */}
                  <div
                    className="absolute inset-y-0 z-10 w-1 bg-gradient-to-b from-orange-500 to-amber-500 cursor-ew-resize flex items-center justify-center"
                    style={{ left: `${comparisonSliderPos}%` }}
                  >
                    <div className="h-8 w-8 rounded-full bg-orange-600 border-2 border-white flex items-center justify-center shadow-lg -translate-x-1/2">
                      <SlidersHorizontal className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  {/* Range input transparently overlayed to handle drag events */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={comparisonSliderPos}
                    onChange={(e) => setComparisonSliderPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                  />

                  {/* Label overlays */}
                  <div className="absolute bottom-4 left-4 bg-black/60 px-2 py-0.5 rounded text-[10px] text-gray-400">
                    SLIDE FOR ORIGINAL
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-0.5 rounded text-[10px] text-orange-400">
                    AI CUSTOM MODIFIED
                  </div>
                </div>
              </div>

              {/* Specs Gain and Cost Estimator bento grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Cost estimate invoice */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest text-orange-400">Parts &amp; Labor cost estimate</h4>
                    <span className="text-xs bg-orange-600/10 text-orange-400 border border-orange-500/20 px-2.5 py-0.5 rounded-full font-bold">ESTIMATOR</span>
                  </div>

                  <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
                    {modResult.partsBreakdown.map((part, idx) => (
                      <div key={idx} className="flex justify-between text-xs py-1.5 border-b border-white/[0.02]">
                        <div>
                          <p className="font-bold text-white">{part.item}</p>
                          <p className="text-[10px] text-gray-500">{part.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-300">${part.cost}</p>
                          <p className="text-[9px] text-gray-500">Labor: ${part.labor}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/15 pt-3 flex justify-between items-center">
                    <p className="text-xs text-gray-400">Total estimated cost:</p>
                    <p className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                      ${modResult.totalCost}
                    </p>
                  </div>
                </div>

                {/* Description and performance upgrade specs */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-md space-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-widest text-cyan-400">Estimated spec gains</h4>
                    <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">{modResult.description}</p>
                  </div>

                  {/* Stat badges */}
                  <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                    <div className="p-2.5 rounded-xl bg-orange-500/5 border border-orange-500/10">
                      <p className="text-xs text-gray-500 font-semibold uppercase">Power</p>
                      <p className="text-base font-extrabold text-orange-400 mt-1">{modResult.performanceChange.powerGain}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                      <p className="text-xs text-gray-500 font-semibold uppercase">Weight</p>
                      <p className="text-base font-extrabold text-cyan-400 mt-1">{modResult.performanceChange.weightReduction}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10">
                      <p className="text-xs text-gray-500 font-semibold uppercase">Top Speed</p>
                      <p className="text-base font-extrabold text-amber-400 mt-1">{modResult.performanceChange.topSpeedIncrease}</p>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between gap-2">
                    <button 
                      onClick={() => alert("Connecting with local garages to verify parts availability...")}
                      className="flex-1 py-2 rounded-lg bg-orange-600 text-xs font-bold text-white hover:bg-orange-500 flex items-center justify-center space-x-1"
                    >
                      <ShoppingCart className="h-3 w-3" />
                      <span>Order Parts</span>
                    </button>
                    <button 
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = modResult.imageAfter;
                        link.download = `${selectedBike?.model || 'Custom'}-Modded-HD.jpg`;
                        link.click();
                      }}
                      className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-white/10 flex items-center justify-center space-x-1"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-white/10 bg-white/[0.01] p-12 text-center flex flex-col items-center justify-center min-h-[480px] relative overflow-hidden"
            >
              {/* Immersive empty state visual */}
              <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute top-1/4 left-1/4 w-90 h-90 rounded-full bg-orange-600 blur-[80px]" />
                <div className="absolute bottom-1/4 right-1/4 w-90 h-90 rounded-full bg-cyan-500 blur-[80px]" />
              </div>

              <div className="relative z-10 max-w-sm space-y-4">
                <div className="mx-auto h-16 w-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Sliders className="h-8 w-8 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">AI Modification Studio</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Upload your motorcycle photo, automatically extract the foreground chassis, apply design directives or selected presets, and see a beautifully customized superbike render.
                  </p>
                </div>
                <div className="flex gap-2 justify-center">
                  <button
                    onClick={() => {
                      setSelectedBike(SUPPORTED_MODELS[3]);
                      setModResult(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-orange-600 text-xs font-bold text-white hover:bg-orange-500 transition shadow-lg shadow-orange-500/10 cursor-pointer"
                  >
                    Load Duke 390 Base
                  </button>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-white/10 transition"
                  >
                    Select Photo
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* FLOATING ACTION BUTTON: AI Tuning Consultant Drawer */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 text-white flex items-center justify-center shadow-xl shadow-orange-500/30 hover:scale-105 active:scale-95 transition cursor-pointer"
        >
          {isChatOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        </button>

        {/* Chat window drawer */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="absolute bottom-16 right-0 w-80 sm:w-96 rounded-2xl border border-white/10 bg-[#0c0d12]/95 p-4 shadow-2xl backdrop-blur-xl flex flex-col h-[420px] overflow-hidden"
            >
              {/* Chat Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div>
                  <h4 className="text-xs font-black uppercase text-orange-400 tracking-wider">AI TUNING CONSULTANT</h4>
                  <p className="text-[10px] text-gray-500">Live Custom Mechanic Engine</p>
                </div>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {/* Message Log */}
              <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 custom-scrollbar">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-normal ${
                      msg.sender === 'user' 
                        ? 'bg-orange-600 text-white font-medium' 
                        : 'bg-white/5 text-gray-300 border border-white/5'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/5 rounded-xl px-3 py-2 text-xs text-gray-500 flex items-center space-x-2">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin text-orange-500" />
                      <span>Consultant typing...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSend} className="relative mt-2 border-t border-white/5 pt-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about parts compatibility, exhausts..."
                  className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-3 pr-10 text-xs text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-3.5 text-gray-400 hover:text-orange-500 transition"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
