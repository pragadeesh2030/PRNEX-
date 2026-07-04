import { useState, FormEvent } from "react";
import { 
  Calculator, 
  Sparkles, 
  HelpCircle, 
  FileText, 
  CheckCircle, 
  Smartphone, 
  Database, 
  Lock, 
  Globe, 
  Zap, 
  Layers, 
  TrendingUp, 
  Percent,
  Receipt
} from "lucide-react";
import { Inquiry } from "../types";

interface CostEstimatorProps {
  onInquiryCreated: (inquiry: Inquiry) => void;
  setActiveTab: (tab: string) => void;
}

export default function CostEstimator({ onInquiryCreated, setActiveTab }: CostEstimatorProps) {
  const [track, setTrack] = useState<"PRNEX" | "PRNEX_PRO">("PRNEX");
  
  // Custom sliders for extra realism
  const [moduleCount, setModuleCount] = useState<number>(4);
  const [complexity, setComplexity] = useState<"standard" | "high" | "critical">("standard");
  const [isUrgent, setIsUrgent] = useState<boolean>(false);

  // State for Academic parameters
  const [academicType, setAcademicType] = useState<"mini" | "major">("mini");
  const [includeDocs, setIncludeDocs] = useState(true);
  const [includePPT, setIncludePPT] = useState(true);
  const [includeCoaching, setIncludeCoaching] = useState(true);

  // State for Corporate parameters
  const [corporateType, setCorporateType] = useState<"landing" | "saas" | "automation">("landing");
  const [hasAuth, setHasAuth] = useState(false);
  const [hasDb, setHasDb] = useState(false);
  const [hasAdmin, setHasAdmin] = useState(false);

  // Client info form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [idea, setIdea] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Real pricing details calculation
  const getDetailedPricingBreakdown = () => {
    let baseEngineering = 0;
    let customModuleRate = 0;
    let addonTotal = 0;
    let timelineBaseDays = 0;
    
    const itemizedAddons: { label: string; amount: number }[] = [];

    // 1. Calculate Base and Addons based on category
    if (track === "PRNEX") {
      baseEngineering = academicType === "mini" ? 490 : 1290;
      customModuleRate = academicType === "mini" ? 150 : 350;
      timelineBaseDays = academicType === "mini" ? 4 : 10;

      if (includeDocs) {
        const amt = academicType === "mini" ? 200 : 500;
        addonTotal += amt;
        itemizedAddons.push({ label: "SRS Documentation Prep", amount: amt });
      }
      if (includePPT) {
        const amt = academicType === "mini" ? 150 : 300;
        addonTotal += amt;
        itemizedAddons.push({ label: "Presentation Slide Layouts", amount: amt });
      }
      if (includeCoaching) {
        const amt = academicType === "mini" ? 250 : 600;
        addonTotal += amt;
        itemizedAddons.push({ label: "Line-by-Line Viva Coaching", amount: amt });
      }
    } else {
      const baseMap = {
        landing: 3500,
        saas: 11000,
        automation: 6500,
      };
      baseEngineering = baseMap[corporateType];
      customModuleRate = corporateType === "landing" ? 800 : corporateType === "saas" ? 1500 : 1200;
      timelineBaseDays = corporateType === "landing" ? 6 : corporateType === "saas" ? 20 : 12;

      if (hasAuth) {
        addonTotal += 2500;
        itemizedAddons.push({ label: "Secure JWT Auth & Encryption", amount: 2500 });
      }
      if (hasDb) {
        addonTotal += 3500;
        itemizedAddons.push({ label: "Relational Database Design", amount: 3500 });
      }
      if (hasAdmin) {
        addonTotal += 4500;
        itemizedAddons.push({ label: "Admin Controller Dashboards", amount: 4500 });
      }
    }

    // 2. Module cost calculation
    const modulesCost = moduleCount * customModuleRate;

    // 3. Complexity Multiplier
    const complexityMultiplier = complexity === "standard" ? 1.0 : complexity === "high" ? 1.25 : 1.5;
    const subtotalBeforeRush = (baseEngineering + modulesCost + addonTotal) * complexityMultiplier;
    
    // 4. Priority Rush Premium
    const rushPremium = isUrgent ? subtotalBeforeRush * 0.25 : 0;
    const preTaxSubtotal = subtotalBeforeRush + rushPremium;

    // 5. Corporate GST Tax (18%)
    const gstTax = preTaxSubtotal * 0.18;
    const finalPrice = preTaxSubtotal + gstTax;

    // 6. Dynamic Timeline estimation
    let days = Math.ceil(timelineBaseDays + (moduleCount * 0.8));
    if (complexity === "high") days = Math.ceil(days * 1.2);
    if (complexity === "critical") days = Math.ceil(days * 1.4);
    if (isUrgent) days = Math.ceil(days * 0.6); // 40% time savings

    // Clamp days to realistic minima
    const minDays = isUrgent ? 3 : 5;
    const finalTimeline = days < minDays ? `${minDays} to ${minDays + 2} Days` : `${days - 1} to ${days + 2} Days`;

    return {
      baseEngineering,
      customModuleRate,
      modulesCost,
      itemizedAddons,
      complexityMultiplier,
      subtotalBeforeRush,
      rushPremium,
      preTaxSubtotal,
      gstTax,
      finalPrice: Math.round(finalPrice),
      finalTimeline,
    };
  };

  const {
    baseEngineering,
    customModuleRate,
    modulesCost,
    itemizedAddons,
    complexityMultiplier,
    rushPremium,
    preTaxSubtotal,
    gstTax,
    finalPrice,
    finalTimeline,
  } = getDetailedPricingBreakdown();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !whatsapp || !idea) {
      alert("Please fill in all the contact details and your project description.");
      return;
    }

    const newInquiry: Inquiry = {
      id: "PRX-" + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      whatsapp,
      projectType: track,
      idea,
      estimatedPrice: finalPrice,
      estimatedTimeline: finalTimeline,
      status: "Reviewing",
      timestamp: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    onInquiryCreated(newInquiry);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setWhatsapp("");
    setIdea("");
    setSubmitted(false);
  };

  return (
    <section id="estimator" className="bg-[#fbfbfd] dark:bg-zinc-950 py-24 px-6 relative overflow-hidden border-t border-zinc-200/80 dark:border-zinc-800/80 transition-colors duration-300">
      <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 glass-premium shadow-3d-premium rounded-3xl p-6 sm:p-10 transition-colors duration-300">
        
        {/* Title */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#0071e3]/10 border border-[#0071e3]/20 flex items-center justify-center text-[#a1152a] dark:text-amber-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-sans font-black text-2xl sm:text-3xl text-[#1d1d1f] dark:text-zinc-100 tracking-tight uppercase">
              Academic PRNEX+ Calculator
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Configure your final year deliverables with complete commercial pricing clarity. Fully itemized with modules and multipliers.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-12 flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50/50 border border-emerald-500/20 flex items-center justify-center text-emerald-600 mb-6 animate-bounce">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="font-sans font-bold text-2xl text-[#1d1d1f] mb-2 uppercase">Scope Logged Successfully</h3>
            <p className="font-sans text-sm text-zinc-500 max-w-md mx-auto leading-relaxed mb-6">
              Thank you, <span className="text-[#1d1d1f] font-semibold">{name}</span>! Your customized, fully itemized estimate has been saved to your dashboard. Our chief engineer will reach out to schedule an engineering sync.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveTab("scoper")}
                className="px-6 py-3 rounded-full bg-[#0071e3] text-white font-sans font-semibold text-xs sm:text-sm hover:bg-[#0077ed] transition-all duration-200 shadow-sm"
              >
                Use AI Blueprint Builder
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-3 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 font-sans font-semibold text-xs sm:text-sm hover:bg-zinc-200 transition-all duration-200"
              >
                Configure New Proposal
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Parameter Column */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Select Track */}
              <div>
                <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider block mb-3">
                  Select Project Category
                </label>
                <div className="grid grid-cols-2 gap-2 bg-zinc-100 p-1.5 rounded-xl border border-zinc-200/80">
                  <button
                    type="button"
                    onClick={() => setTrack("PRNEX")}
                    className={`py-2 px-3 rounded-lg text-xs font-sans font-semibold transition-all duration-200 ${
                      track === "PRNEX"
                        ? "bg-white text-[#1d1d1f] shadow-sm"
                        : "text-zinc-500 hover:text-zinc-900"
                    }`}
                  >
                    Academic (PRNEX+)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTrack("PRNEX_PRO")}
                    className={`py-2 px-3 rounded-lg text-xs font-sans font-semibold transition-all duration-200 ${
                      track === "PRNEX_PRO"
                        ? "bg-[#1d1d1f] text-white shadow-sm"
                        : "text-zinc-500 hover:text-zinc-900"
                    }`}
                  >
                    Corporate (PRNEX+ PRO)
                  </button>
                </div>
              </div>

              {/* Dynamic Categories */}
              {track === "PRNEX" ? (
                // Academic Parameter View
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider block mb-3">
                      Project Scale
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAcademicType("mini")}
                        className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                          academicType === "mini"
                            ? "border-blue-500 bg-blue-500/5 text-[#1d1d1f]"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        <h4 className="font-bold text-sm text-[#1d1d1f]">Mini Project</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Single-view dashboards, straightforward scripting, lightweight files.</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAcademicType("major")}
                        className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                          academicType === "major"
                            ? "border-blue-500 bg-blue-500/5 text-[#1d1d1f]"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        <h4 className="font-bold text-sm text-[#1d1d1f]">Major / Final Year</h4>
                        <p className="text-[10px] text-zinc-500 mt-1">Advanced multi-tier databases, dynamic charting, high-scoring logic layers.</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider block mb-3">
                      Add-on Deliverables
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={includeDocs}
                            onChange={(e) => setIncludeDocs(e.target.checked)}
                            className="w-4 h-4 rounded text-blue-500 focus:ring-blue-500 bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-semibold text-[#1d1d1f] block">
                              Professional Report & Documentation
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              System Architecture diagrams, UML diagrams, and structured SRS reports.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-zinc-800 font-bold">
                          +₹{academicType === "mini" ? "200" : "500"}
                        </span>
                      </label>

                      <label className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={includePPT}
                            onChange={(e) => setIncludePPT(e.target.checked)}
                            className="w-4 h-4 rounded text-blue-500 focus:ring-blue-500 bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-semibold text-[#1d1d1f] block">
                              Presentation PowerPoint Slides (PPT)
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              Polished slideshow templates tailored for college reviewers.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-zinc-800 font-bold">
                          +₹{academicType === "mini" ? "150" : "300"}
                        </span>
                      </label>

                      <label className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={includeCoaching}
                            onChange={(e) => setIncludeCoaching(e.target.checked)}
                            className="w-4 h-4 rounded text-blue-500 focus:ring-blue-500 bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-semibold text-[#1d1d1f] block">
                              Line-by-Line Code Oral Coaching
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              Personal review session to guarantee high grades on Viva tests.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-zinc-800 font-bold">
                          +₹{academicType === "mini" ? "250" : "600"}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              ) : (
                // Corporate Parameter View
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider block mb-3">
                      Website Architecture
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setCorporateType("landing")}
                        className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                          corporateType === "landing"
                            ? "border-[#0071e3] bg-[#0071e3]/5 text-[#1d1d1f]"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        <Globe className="w-4 h-4 text-[#0071e3] mx-auto mb-1" />
                        <h4 className="font-bold text-[11px] text-[#1d1d1f]">Landing Page</h4>
                        <p className="text-[8px] text-zinc-500 mt-0.5">High-end Landing</p>
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => setCorporateType("saas")}
                        className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                          corporateType === "saas"
                            ? "border-[#0071e3] bg-[#0071e3]/5 text-[#1d1d1f]"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        <Smartphone className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                        <h4 className="font-bold text-[11px] text-[#1d1d1f]">SaaS Portal</h4>
                        <p className="text-[8px] text-zinc-500 mt-0.5">Client Portal & Apps</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCorporateType("automation")}
                        className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                          corporateType === "automation"
                            ? "border-[#0071e3] bg-[#0071e3]/5 text-[#1d1d1f]"
                            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300"
                        }`}
                      >
                        <Database className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                        <h4 className="font-bold text-[11px] text-[#1d1d1f]">Automation</h4>
                        <p className="text-[8px] text-zinc-500 mt-0.5">Python & Scripts</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider block mb-3">
                      Advanced Features
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={hasAuth}
                            onChange={(e) => setHasAuth(e.target.checked)}
                            className="w-4 h-4 rounded text-[#0071e3] focus:ring-[#0071e3] bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-medium text-[#1d1d1f] flex items-center gap-1">
                              <Lock className="w-3.5 h-3.5 text-zinc-400" />
                              Secure JWT User Authentication
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              JWT token login, passwords encrypted with bcrypt.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#0071e3] font-bold">+₹2,500</span>
                      </label>

                      <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={hasDb}
                            onChange={(e) => setHasDb(e.target.checked)}
                            className="w-4 h-4 rounded text-[#0071e3] focus:ring-[#0071e3] bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-medium text-[#1d1d1f] flex items-center gap-1">
                              <Database className="w-3.5 h-3.5 text-zinc-400" />
                              Relational Database Integration
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              Postgres or SQLite structured data persistence.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#0071e3] font-bold">+₹3,500</span>
                      </label>

                      <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={hasAdmin}
                            onChange={(e) => setHasAdmin(e.target.checked)}
                            className="w-4 h-4 rounded text-[#0071e3] focus:ring-[#0071e3] bg-white border-zinc-300"
                          />
                          <div>
                            <span className="text-xs sm:text-sm font-sans font-medium text-[#1d1d1f] flex items-center gap-1">
                              <Globe className="w-3.5 h-3.5 text-zinc-400" />
                              Dynamic Admin Analytics Dashboard
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              Content CRUD controls, status pipelines, metric cards.
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-[#0071e3] font-bold">+₹4,500</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Slider for Volume & Complexity (highly real!) */}
              <div className="bg-zinc-50/50 p-4 border border-zinc-200 rounded-2xl space-y-4">
                {/* 1. Custom Modules Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-blue-500" />
                      Number of Feature Modules
                    </span>
                    <span className="font-mono font-bold text-[#1d1d1f] bg-white border px-2 py-0.5 rounded">
                      {moduleCount} {moduleCount === 1 ? "Module" : "Modules"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    value={moduleCount}
                    onChange={(e) => setModuleCount(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[#0071e3]"
                  />
                  <div className="flex justify-between text-[9px] text-zinc-400">
                    <span>1 Minimal view</span>
                    <span>15 Complex system views</span>
                  </div>
                </div>

                {/* 2. Custom Complexity Selectors */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase block tracking-wider">
                    Software Complexity Tier
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setComplexity("standard")}
                      className={`py-2 px-3 rounded-xl text-center text-xs font-bold font-sans border transition-all ${
                        complexity === "standard"
                          ? "border-blue-500 bg-blue-500/5 text-[#1d1d1f]"
                          : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300"
                      }`}
                    >
                      <span className="block">Standard</span>
                      <span className="text-[8px] font-normal text-zinc-400">1.0x Rate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComplexity("high")}
                      className={`py-2 px-3 rounded-xl text-center text-xs font-bold font-sans border transition-all ${
                        complexity === "high"
                          ? "border-blue-500 bg-blue-500/5 text-[#1d1d1f]"
                          : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300"
                      }`}
                    >
                      <span className="block">Complex</span>
                      <span className="text-[8px] font-normal text-zinc-400">1.25x Rate</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComplexity("critical")}
                      className={`py-2 px-3 rounded-xl text-center text-xs font-bold font-sans border transition-all ${
                        complexity === "critical"
                          ? "border-blue-500 bg-blue-500/5 text-[#1d1d1f]"
                          : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300"
                      }`}
                    >
                      <span className="block">Enterprise</span>
                      <span className="text-[8px] font-normal text-zinc-400">1.50x Rate</span>
                    </button>
                  </div>
                </div>

                {/* 3. Priority Toggle */}
                <div className="pt-2">
                  <label className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-zinc-200 cursor-pointer hover:border-zinc-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isUrgent}
                        onChange={(e) => setIsUrgent(e.target.checked)}
                        className="w-4 h-4 rounded text-[#0071e3] focus:ring-[#0071e3] bg-white border-zinc-300"
                      />
                      <div className="text-left">
                        <span className="text-xs sm:text-sm font-sans font-semibold text-zinc-800 flex items-center gap-1">
                          <Zap className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
                          Priority Delivery & Express SLA
                        </span>
                        <span className="text-[10px] text-zinc-500 block">
                          Guarantees 40% time savings. Engineering priority.
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-amber-600 font-bold">+25%</span>
                  </label>
                </div>
              </div>

            </div>

            {/* Right Summary Column: FULL ITEMISED LEDGER BILL INVOICE */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-5 space-y-5 shadow-sm text-left relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl pointer-events-none rounded-full"></div>
                
                {/* Header of Ledger */}
                <div className="flex items-center gap-2 border-b border-zinc-200 pb-3">
                  <Receipt className="w-4 h-4 text-zinc-500" />
                  <h3 className="font-sans font-black text-xs text-[#1d1d1f] uppercase tracking-wider">
                    Corporate Ledger Invoice
                  </h3>
                </div>

                {/* Ledger Items List */}
                <div className="space-y-2.5 text-xs">
                  {/* Base rate row */}
                  <div className="flex justify-between items-center text-zinc-500">
                    <span>Base Software Architecture</span>
                    <span className="font-mono text-zinc-800">₹{baseEngineering.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Modules calculations row */}
                  <div className="flex justify-between items-center text-zinc-500">
                    <span>Custom Modules ({moduleCount} × ₹{customModuleRate})</span>
                    <span className="font-mono text-zinc-800">₹{modulesCost.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Addon deliverables */}
                  {itemizedAddons.map((add, idx) => (
                    <div key={idx} className="flex justify-between items-center text-zinc-500">
                      <span>{add.label}</span>
                      <span className="font-mono text-zinc-800">+₹{add.amount.toLocaleString("en-IN")}</span>
                    </div>
                  ))}

                  {/* Complexity multiplier row */}
                  {complexityMultiplier > 1.0 && (
                    <div className="flex justify-between items-center text-zinc-500">
                      <span>Complexity Surcharge ({complexity === "high" ? "1.25x" : "1.50x"})</span>
                      <span className="font-mono text-emerald-600">Applied Weight</span>
                    </div>
                  )}

                  {/* Priority rush fee */}
                  {isUrgent && (
                    <div className="flex justify-between items-center text-zinc-500">
                      <span>Express Delivery Surcharge (+25%)</span>
                      <span className="font-mono text-amber-600">+₹{Math.round(rushPremium).toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  {/* Divider */}
                  <div className="border-t border-zinc-200/80 my-2 pt-2 space-y-2.5">
                    {/* Tax row */}
                    <div className="flex justify-between items-center text-[11px] text-zinc-400 font-medium">
                      <span>Indian GST Audit tax (18% code)</span>
                      <span className="font-mono">₹{Math.round(gstTax).toLocaleString("en-IN")}</span>
                    </div>

                    {/* Timeline row */}
                    <div className="flex justify-between items-center text-[11px] text-zinc-400 font-medium">
                      <span>Est. Engineering Cycles</span>
                      <span className="text-zinc-700 font-bold bg-white border border-zinc-200 px-2 py-0.5 rounded text-[10px]">
                        {finalTimeline}
                      </span>
                    </div>

                    {/* Grand net total row */}
                    <div className="border-t border-zinc-300 pt-3 flex justify-between items-end">
                      <span className="text-xs font-black text-[#1d1d1f] uppercase tracking-wider">Total Est. Invoice</span>
                      <div className="text-right">
                        <span className="text-2xl font-mono font-black text-[#1d1d1f]">₹{finalPrice.toLocaleString("en-IN")}</span>
                        <span className="text-[8px] text-zinc-400 block font-medium uppercase mt-0.5">NET TOTAL (TAXES INCLUDED)</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Inquiry Intake Form */}
              <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 rounded-3xl p-5 space-y-4 shadow-sm text-left">
                <div className="space-y-3">
                  <h4 className="font-sans text-[10px] font-bold text-zinc-400 uppercase tracking-wider border-b border-zinc-150 pb-1 mt-1">
                    Lock-In Quotation Ticket
                  </h4>

                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#fbfbfd] border border-zinc-200 rounded-xl px-4 py-2 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white focus:ring-1 focus:ring-[#0071e3]/25 transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#fbfbfd] border border-zinc-200 rounded-xl px-4 py-2 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white focus:ring-1 focus:ring-[#0071e3]/25 transition-all"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp Mobile No (e.g. 8608436540)"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full bg-[#fbfbfd] border border-zinc-200 rounded-xl px-4 py-2 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white focus:ring-1 focus:ring-[#0071e3]/25 transition-all"
                    />
                  </div>

                  <div>
                    <textarea
                      required
                      rows={3}
                      placeholder="Briefly state your requirements (e.g., 'Project Jarvis core implementation')"
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      className="w-full bg-[#fbfbfd] border border-zinc-200 rounded-xl px-4 py-2 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white focus:ring-1 focus:ring-[#0071e3]/25 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded-full font-sans font-bold text-xs text-white transition-all duration-300 shadow-sm btn-glow-glass ${
                    track === "PRNEX"
                      ? "bg-zinc-900 hover:bg-black"
                      : "bg-[#a1152a] hover:bg-[#b52037]"
                  }`}
                >
                  Generate Official Ticket
                </button>
              </form>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
