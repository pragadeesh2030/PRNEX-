import { Check, ArrowRight, Laptop, Award, ShieldAlert, CodeSquare, Server, Cpu } from "lucide-react";

interface OfferingsProps {
  onSelectTab: (tab: string) => void;
}

export default function Offerings({ onSelectTab }: OfferingsProps) {
  const prnexFeatures = [
    "High-grade custom Mini & Final Year Projects",
    "Complete Source Code from scratch",
    "Professional Documentation (SDR/SRS/Reports)",
    "Ready-to-present PowerPoint PPT Slides",
    "Line-by-line interactive Viva coaching",
    "Tailored preparation for external examiners",
  ];

  const prnexProFeatures = [
    "High-end React (NPM) modern frontend systems",
    "High-performance backend servers (Python-based)",
    "Custom databases & automation script setups",
    "Modern, zero-lag responsive visual designs",
    "Secure RESTful APIs & CORS configurations",
    "1-on-1 direct lead-developer communication",
  ];

  return (
    <section id="offerings" className="bg-[#fbfbfd] py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden border-t border-zinc-200/80 transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[800px] h-[300px] sm:h-[800px] rounded-full bg-blue-500/5 blur-[80px] sm:blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-sans font-black text-2xl sm:text-3.5xl md:text-5xl tracking-tight text-[#1d1d1f] mb-4">
            CHOOSE YOUR DISCIPLINE
          </h2>
          <p className="font-sans text-[#86868b] text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed px-2">
            Whether you are a final-year student aiming for academic honors or an enterprise seeking premium software automation, we have a custom engineered tier for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* PRNEX+ Student Card */}
          <div className="flex flex-col glass-premium shadow-3d-premium rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden transition-all duration-300 hover:border-amber-400 group">
            {/* Top gold line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber-400"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="inline-flex px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-[10px] font-mono uppercase tracking-wider mb-2.5">
                  Academic Track
                </span>
                <h3 className="font-sans font-black text-xl sm:text-2xl md:text-3xl text-[#1d1d1f]">PRNEX+</h3>
                <p className="font-sans text-xs text-zinc-400 mt-1 uppercase tracking-wide font-medium">
                  Creating software projects for final year students
                </p>
              </div>
              <div className="text-left sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start">
                <span className="text-zinc-400 text-xs font-medium block">Entry Tier</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-lg font-mono text-amber-600 font-bold">₹</span>
                  <span className="text-2xl sm:text-3xl md:text-4xl font-mono font-bold text-[#1d1d1f]">598</span>
                </div>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-[#86868b] leading-relaxed mb-6 sm:mb-8">
              We build custom projects from the ground up, delivering everything you need to clear your practical review with perfect scores. Absolute transparency.
            </p>

            <div className="border-t border-zinc-100 my-4 sm:my-6"></div>

            <h4 className="font-sans text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3.5">
              What you receive:
            </h4>
            
            <ul className="space-y-3 mb-8 sm:mb-10 flex-grow">
              {prnexFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-zinc-600 text-xs sm:text-sm">
                  <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 flex-shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-600" />
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelectTab("estimator")}
              className="w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-sans font-semibold bg-[#1d1d1f] hover:bg-black text-white shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all duration-300 cursor-pointer active:scale-95"
            >
              Estimate Academic Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* PRNEX+ PRO Card */}
          <div className="flex flex-col glass-premium shadow-3d-premium rounded-3xl p-5 sm:p-8 md:p-10 relative overflow-hidden transition-all duration-300 hover:border-[#0071e3] group">
            {/* Top blue line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#0071e3]"></div>

            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <span className="inline-flex px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0071e3] text-[10px] font-mono uppercase tracking-wider mb-2.5">
                  Enterprise Track
                </span>
                <h3 className="font-sans font-black text-xl sm:text-2xl md:text-3xl text-[#1d1d1f]">PRNEX+ PRO</h3>
                <p className="font-sans text-xs text-zinc-400 mt-1 uppercase tracking-wide font-medium">
                  Creating websites and automation for companies
                </p>
              </div>
              <div className="text-left sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start">
                <span className="text-zinc-400 text-xs font-medium block">Premium Engineering</span>
                <span className="text-xs sm:text-sm font-sans font-bold text-[#0071e3]">Custom Scoped</span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-[#86868b] leading-relaxed mb-6 sm:mb-8">
              High-performance, secure, modern client-server pipelines. Custom-built workflows that eliminate lag and fully automate business routines.
            </p>

            <div className="border-t border-zinc-100 my-4 sm:my-6"></div>

            <h4 className="font-sans text-[10px] sm:text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3.5">
              Our industry-standard stack:
            </h4>

            <ul className="space-y-3 mb-8 sm:mb-10 flex-grow">
              {prnexProFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-zinc-600 text-xs sm:text-sm">
                  <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 flex-shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#0071e3]" />
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelectTab("scoper")}
              className="w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-sans font-semibold bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-[0_4px_12px_rgba(0,113,227,0.2)] transition-all duration-300 cursor-pointer active:scale-95"
            >
              Scope Corporate System
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Feature Bento Grid (Brief Overview of workflow blocks) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 text-center">
          <div className="glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default transition-all duration-300">
            <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-[#1d1d1f] mb-3 border border-zinc-200/60">
              <Laptop className="w-5 h-5" />
            </div>
            <h5 className="font-sans font-black text-xs sm:text-sm text-[#1d1d1f] mb-1 uppercase tracking-wider">React Interfaces</h5>
            <p className="font-sans text-[11px] sm:text-xs text-zinc-500 leading-normal">Fast, fluid, mobile-responsive interfaces using Tailwind CSS.</p>
          </div>

          <div className="glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default transition-all duration-300">
            <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-[#1d1d1f] mb-3 border border-zinc-200/60">
              <Cpu className="w-5 h-5" />
            </div>
            <h5 className="font-sans font-black text-xs sm:text-sm text-[#1d1d1f] mb-1 uppercase tracking-wider">Python Engines</h5>
            <p className="font-sans text-[11px] sm:text-xs text-zinc-500 leading-normal">Automation, machine learning models, and high-performance server logic.</p>
          </div>

          <div className="glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default transition-all duration-300">
            <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-[#1d1d1f] mb-3 border border-zinc-200/60">
              <Award className="w-5 h-5 text-amber-500 animate-pulse" />
            </div>
            <h5 className="font-sans font-black text-xs sm:text-sm text-[#1d1d1f] mb-1 uppercase tracking-wider">Perfect Scores</h5>
            <p className="font-sans text-[11px] sm:text-xs text-zinc-500 leading-normal">Complete compliance with university criteria & SRS guidelines.</p>
          </div>

          <div className="glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default transition-all duration-300">
            <div className="mx-auto w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-[#1d1d1f] mb-3 border border-zinc-200/60">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h5 className="font-sans font-black text-xs sm:text-sm text-[#1d1d1f] mb-1 uppercase tracking-wider">Zero Middlemen</h5>
            <p className="font-sans text-[11px] sm:text-xs text-zinc-500 leading-normal">Communicate directly with the builders crafting your technology.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
