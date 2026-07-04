import { motion } from "motion/react";
import { ArrowRight, Sparkles, HelpCircle, FileCheck, Shield } from "lucide-react";
import Logo from "./Logo";
import Magnetic from "./Magnetic";

interface HeroProps {
  onGetStarted: (tab: string) => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  // Common spring transition preset for premium feeling
  const springPreset = {
    type: "spring",
    stiffness: 70,
    damping: 17,
  };

  return (
    <div className="relative min-h-screen bg-[#fbfbfd] text-[#1d1d1f] overflow-hidden flex flex-col justify-center items-center px-4 sm:px-6 md:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24 transition-colors duration-300">
      {/* Background Radial Glows */}
      <div className="absolute top-0 left-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-blue-500/10 blur-[120px] sm:blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-zinc-200/50 blur-[120px] sm:blur-[180px] pointer-events-none"></div>

      {/* Abstract Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e7_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e7_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl w-full flex flex-col items-center">
        {/* PROMINENT CENTERED COMPANY LOGO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ ...springPreset, delay: 0.1 }}
          className="flex flex-col items-center gap-3 mb-6 sm:mb-8 select-none cursor-default"
        >
          <Logo className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-md" />
        </motion.div>

        {/* COMPELLING ONE-SENTENCE TAGLINE DIRECTLY BELOW LOGO */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPreset, delay: 0.2 }}
          className="font-sans font-black text-lg sm:text-2xl md:text-3xl lg:text-4.5xl text-[#1d1d1f] tracking-tight leading-tight max-w-3xl mb-4 px-2 sm:px-4 uppercase"
        >
          Elite 1-on-1 software deliverables and expert Viva Voce preparation, hand-crafted with absolute zero middlemen.
        </motion.h1>

        {/* Premium Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPreset, delay: 0.35 }}
          className="font-sans text-[#86868b] text-[11px] sm:text-xs md:text-sm lg:text-base max-w-2xl leading-relaxed tracking-wide mb-8 sm:mb-10 px-2 sm:px-4"
        >
          Welcome to <span className="text-[#1d1d1f] font-semibold">PR NEX+</span>. We eliminate corporate noise, remove bloated agency layers, and deliver custom-designed full-stack codes, presentations, and technical coaching directly to your workspace.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPreset, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-xs sm:max-w-none px-4 sm:px-0 mb-12 sm:mb-16"
        >
          <Magnetic className="w-full sm:w-auto">
            <button
              onClick={() => onGetStarted("scoper")}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-sans font-semibold bg-[#1d1d1f] text-white hover:bg-black shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 cursor-pointer active:scale-95 btn-glow-glass"
            >
              <Sparkles className="w-4 h-4 text-[#ffd13b] fill-[#ffd13b]" />
              Scoper Co Sys
              <ArrowRight className="w-4 h-4" />
            </button>
          </Magnetic>

          <Magnetic className="w-full sm:w-auto">
            <button
              onClick={() => onGetStarted("estimator")}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-sans font-semibold bg-white/60 border border-zinc-200 text-zinc-800 hover:bg-zinc-50 backdrop-blur-md transition-all duration-300 cursor-pointer active:scale-95 btn-glow-glass"
            >
              <HelpCircle className="w-4 h-4 text-[#a1152a]" />
              Estimate ACC Proj
            </button>
          </Magnetic>
        </motion.div>

        {/* Highlight Stats / Mini Flyer Grid with Glassmorphic design */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springPreset, delay: 0.65 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 w-full max-w-5xl mt-6 sm:mt-8 pt-8 sm:pt-10 border-t border-zinc-200/60"
        >
          {/* Stat 1 */}
          <motion.div 
            whileHover={{ scale: 1.02, y: -4 }}
            className="flex flex-col items-center md:items-start text-center md:text-left glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-400/10 flex items-center justify-center mb-3 sm:mb-4 border border-amber-400/20">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
            </div>
            <h3 className="font-sans font-black text-base sm:text-lg mb-1 text-[#1d1d1f] uppercase tracking-tight">Academic Excellence</h3>
            <p className="font-sans text-xs text-zinc-500 leading-relaxed">
              Complete final year deliverables: clean modular source code, pro PPTs, comprehensive documentation, and line-by-line coaching.
            </p>
          </motion.div>

          {/* Stat 2 */}
          <motion.div 
            whileHover={{ scale: 1.02, y: -4 }}
            className="flex flex-col items-center md:items-start text-center md:text-left glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-3 sm:mb-4 border border-blue-500/20">
              <FileCheck className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
            </div>
            <h3 className="font-sans font-black text-base sm:text-lg mb-1 text-[#1d1d1f] uppercase tracking-tight">Full-Stack Capability</h3>
            <p className="font-sans text-xs text-zinc-500 leading-relaxed">
              High-end React interfaces integrated seamlessly with performance backends, custom database structures, and automated workflows.
            </p>
          </motion.div>

          {/* Stat 3 */}
          <motion.div 
            whileHover={{ scale: 1.02, y: -4 }}
            className="flex flex-col items-center md:items-start text-center md:text-left glass-premium shadow-3d-premium p-5 sm:p-6 rounded-3xl cursor-default"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-3 sm:mb-4 border border-emerald-500/20">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
            </div>
            <h3 className="font-sans font-black text-base sm:text-lg mb-1 text-[#1d1d1f] uppercase tracking-tight">Zero Middlemen</h3>
            <p className="font-sans text-xs text-zinc-500 leading-relaxed">
              Absolute zero middlemen. Direct line communication, robust milestones, fast iteration cycles, and full IP transparency.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
