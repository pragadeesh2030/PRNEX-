import { useState, useEffect, useRef, FormEvent } from "react";
import { ClipboardList, ExternalLink, Calendar, Layers, Cpu, Code, BookOpen, Clock, AlertCircle, Lock, ShieldCheck, KeyRound, ArrowRight } from "lucide-react";
import { Inquiry } from "../types";

interface InquiryDashboardProps {
  inquiries: Inquiry[];
  onClose: () => void;
}

export default function InquiryDashboard({ inquiries, onClose }: InquiryDashboardProps) {
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [passError, setPassError] = useState("");
  const pinInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAdminUnlocked && pinInputRef.current) {
      pinInputRef.current.focus();
    }
  }, [isAdminUnlocked]);

  const handleAdminAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (adminPassword.trim() === "20") {
      setIsAdminUnlocked(true);
      setPassError("");
    } else {
      setPassError("Access Denied: Invalid Administrative Password.");
      setAdminPassword("");
    }
  };

  const getStatusColor = (status: Inquiry["status"]) => {
    switch (status) {
      case "Reviewing":
        return "bg-amber-100 border-amber-200 text-amber-800 dark:bg-amber-950/40 dark:border-amber-900/40 dark:text-amber-400";
      case "Allocated":
        return "bg-blue-100 border-blue-200 text-blue-800 dark:bg-blue-950/40 dark:border-blue-900/40 dark:text-blue-400";
      case "In Development":
        return "bg-indigo-100 border-indigo-200 text-indigo-800 dark:bg-indigo-950/40 dark:border-indigo-900/40 dark:text-indigo-400";
      case "Documentation Ready":
        return "bg-emerald-100 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-900/40 dark:text-emerald-400";
      case "Completed":
        return "bg-emerald-500 text-white font-bold border-emerald-600 dark:bg-emerald-600/80 dark:border-emerald-700 dark:text-white";
      default:
        return "bg-zinc-100 text-zinc-500 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      {!isAdminUnlocked ? (
        /* Glassmorphic Admin PIN Gate Screen */
        <div className="w-full max-w-md bg-white/80 dark:bg-zinc-950/85 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-center transition-all animate-fade-in">
          <div className="space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 dark:border-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto mb-3 shadow-inner">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-sans font-black text-xl text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-tight">
              Admin Gateway Authorization
            </h3>
            <p className="font-sans text-xs text-[#86868b] dark:text-zinc-400 max-w-xs mx-auto leading-relaxed">
              This terminal tracks direct system orders and inquiries. Enter the administrative passkey to unlock access.
            </p>
          </div>

          <form onSubmit={handleAdminAuthSubmit} className="space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase block tracking-wider">
                System Passkey
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-zinc-400 dark:text-zinc-600">
                  <KeyRound className="w-4 h-4" />
                </span>
                <input
                  ref={pinInputRef}
                  type="password"
                  required
                  placeholder="Enter administrator passkey"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="w-full h-11 bg-white/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-10 pr-4 text-sm text-[#1d1d1f] dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white dark:focus:bg-zinc-900 transition-all shadow-inner"
                />
              </div>
            </div>

            {passError && (
              <p className="text-[11px] text-rose-600 dark:text-rose-400 font-sans font-semibold flex items-center gap-1">
                ⚠️ {passError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-11 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 text-xs text-zinc-500 dark:text-zinc-400 font-sans font-bold transition-all cursor-pointer text-center flex items-center justify-center"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 h-11 rounded-full bg-[#1d1d1f] dark:bg-white text-white dark:text-zinc-950 hover:bg-black dark:hover:bg-zinc-100 text-xs font-sans font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                Access Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="pt-2 text-[9px] text-zinc-400 dark:text-zinc-600 font-mono">
            SECURE REPOSITORY ACCESS NODE
          </div>
        </div>
      ) : (
        /* Fully Authorized Dashboard View */
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden animate-fade-in transition-colors duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 transition-colors duration-300">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-sans font-black text-sm sm:text-base text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-tight">
                  Admin tracking Dashboard
                </h3>
                <p className="font-sans text-[10px] text-zinc-500 dark:text-zinc-450">
                  Administrative node. Secure session activated.
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-full bg-[#1d1d1f] dark:bg-zinc-800 hover:bg-black dark:hover:bg-zinc-700 text-xs text-white dark:text-zinc-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Tickets Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-[#fbfbfd]">
          {inquiries.length === 0 ? (
            <div className="text-center py-12 space-y-4 max-w-sm mx-auto">
              <ClipboardList className="w-12 h-12 text-zinc-300 mx-auto animate-pulse" />
              <div className="space-y-1">
                <h4 className="font-sans font-bold text-zinc-800 text-sm">No Active Tickets Found</h4>
                <p className="font-sans text-xs text-zinc-500 leading-relaxed">
                  You haven't submitted any inquiries or blueprints yet. Customize a project in the Cost Configurator or the AI Scoper to launch a tracked ticket!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-4 hover:border-zinc-350 transition-all duration-200 shadow-sm"
                >
                  {/* Status header line */}
                  <div className="flex flex-wrap gap-2 items-center justify-between border-b border-zinc-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-zinc-400">{inq.id}</span>
                      <span className="text-[10px] text-zinc-350 font-sans">•</span>
                      <span className="text-[11px] font-sans font-semibold text-[#1d1d1f]">
                        {inq.name}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-widest border ${getStatusColor(inq.status)}`}>
                      {inq.status}
                    </span>
                  </div>

                  {/* Body description */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <div className="md:col-span-8 space-y-2">
                      <h4 className="font-sans font-bold text-xs text-zinc-400">Target Project Idea:</h4>
                      <p className="font-sans text-xs text-[#1d1d1f] leading-relaxed italic">
                        "{inq.idea}"
                      </p>
                    </div>

                    <div className="md:col-span-4 bg-zinc-50 p-3 rounded-xl space-y-2 border border-zinc-200 text-right">
                      <div className="flex justify-between md:justify-end md:gap-3 text-[10px] text-zinc-500">
                        <span>Timeline:</span>
                        <span className="text-[#1d1d1f] font-mono font-medium">{inq.estimatedTimeline}</span>
                      </div>
                      <div className="flex justify-between md:justify-end md:gap-3 text-[10px] text-zinc-500">
                        <span>Rate:</span>
                        <span className="text-[#0071e3] font-mono font-bold">₹{inq.estimatedPrice.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bound AI Blueprint Display (Expandable inside tracker) */}
                  {inq.blueprint && (
                    <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-200 space-y-3">
                      <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-mono uppercase tracking-wider">
                        <Layers className="w-3.5 h-3.5" />
                        <span>AI Compiled Tech blueprint Attached</span>
                      </div>
                      <h5 className="font-sans font-bold text-xs text-[#1d1d1f]">{inq.blueprint.projectName}</h5>
                      <p className="font-sans text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">
                        {inq.blueprint.summary}
                      </p>
                      
                      {/* Blueprint brief specs */}
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {inq.blueprint.techStack.map((tech, idx) => (
                          <span key={idx} className="text-[8px] font-mono text-zinc-600 bg-white px-2 py-0.5 rounded border border-zinc-200">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer metadata */}
                  <div className="flex justify-between items-center text-[10px] text-zinc-400 pt-1 border-t border-zinc-100">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                      {inq.timestamp}
                    </span>
                    <span className="text-[#0071e3] font-medium">WhatsApp: {inq.whatsapp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info alert */}
        <div className="p-4 bg-zinc-50 border-t border-zinc-200 text-center text-[10px] text-zinc-500 flex justify-center items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-zinc-400" />
          <span>Status updates synchronize live in your local environment. Keep this window cached.</span>
        </div>
      </div>
    )}
    </div>
  );
}
