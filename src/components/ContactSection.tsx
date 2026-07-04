import { Mail, PhoneCall, ArrowUpRight, ShieldCheck, Heart } from "lucide-react";
import Logo from "./Logo";

export default function ContactSection() {
  return (
    <footer id="contact" className="bg-[#fbfbfd] dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-24 pb-12 px-6 relative overflow-hidden transition-colors duration-300">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-16">
        
        {/* Core Tagline Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-sans font-black text-3xl sm:text-5xl md:text-6xl text-[#1d1d1f] dark:text-zinc-100 tracking-tight leading-[0.95] uppercase">
            ELIMINATE CORPORATE NOISE. <br />
            <span className="text-[#0071e3]">DIRECT ENGINEERING.</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-500 dark:text-zinc-450 max-w-lg mx-auto leading-relaxed">
            Skip the bloated agencies, sales pitches, and administrative delays. Talk directly to the core developers crafting your systems. Perfect outcomes, guaranteed.
          </p>
        </div>

        {/* Contact Medium Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Email Block */}
          <a
            href="mailto:prnex2@gmail.com"
            className="group flex items-center justify-between p-6 glass-premium shadow-3d-premium rounded-2xl hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#0071e3] group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-widest block font-medium">Direct Dispatch</span>
                <span className="font-sans font-bold text-sm text-[#1d1d1f] dark:text-zinc-200 block">prnex2@gmail.com</span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-zinc-750 transition-colors" />
          </a>

          {/* WhatsApp Block */}
          <a
            href="https://wa.me/918608436540"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between p-6 glass-premium shadow-3d-premium rounded-2xl hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-widest block font-medium">WhatsApp Instant</span>
                <span className="font-sans font-bold text-sm text-[#1d1d1f] dark:text-zinc-200 block">8608436540</span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-zinc-750 transition-colors" />
          </a>
        </div>

        {/* Brand Bar */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Logo className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2 text-[10px] text-zinc-400 dark:text-zinc-500 font-sans max-w-sm text-center md:text-left leading-normal">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>
              Founded by <strong className="text-zinc-700 dark:text-zinc-300">PRAGADEESH</strong>. Fully Compliant 1-on-1 Software Deliverables. All Intellectual Property Retained by Client.
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-500 font-sans">
            <span>© 2026 PR NEX+</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Crafted in India
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
