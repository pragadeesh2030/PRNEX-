import { useState, FormEvent } from "react";
import { Sparkles, Send, Library, BookOpen, Layers, MessageSquare, BadgeAlert, ArrowRight, CheckCircle2 } from "lucide-react";
import { ProjectScope, Inquiry } from "../types";

interface AIScoperProps {
  onInquiryCreated: (inquiry: Inquiry) => void;
  setActiveTab: (tab: string) => void;
}

const TEMPLATES = [
  {
    title: "AI Chest X-Ray Classifier",
    desc: "Deep learning model using PyTorch and FastAPI to analyze and classify lung conditions from uploaded radiographs.",
    track: "PRNEX"
  },
  {
    title: "IoT Smart Parking Network",
    desc: "A responsive dashboard mapping localized ESP32 sensor values with a real-time reservation system.",
    track: "PRNEX"
  },
  {
    title: "E-Commerce Recommendation SaaS",
    desc: "A highly modular corporate multi-tenant online storefront driven by user purchase habits and item filtering.",
    track: "PRNEX_PRO"
  }
];

export default function AIScoper({ onInquiryCreated, setActiveTab }: AIScoperProps) {
  const [idea, setIdea] = useState("");
  const [track, setTrack] = useState<"PRNEX" | "PRNEX_PRO">("PRNEX");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [blueprint, setBlueprint] = useState<ProjectScope | null>(null);
  
  // Checkout after blueprint generated
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  const handleGenerate = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!idea.trim()) return;

    setLoading(true);
    setError("");
    setBlueprint(null);

    try {
      const response = await fetch("/api/scope-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idea,
          projectType: track === "PRNEX" ? "Final Year Academic Project (Viva Ready)" : "Corporate Business Platform",
          complexity: "Professional Elite"
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Internal Server Error");
      }

      setBlueprint(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to establish a channel with the AI Architect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateClick = (title: string, desc: string, trackType: string) => {
    setIdea(`${title}: ${desc}`);
    setTrack(trackType as "PRNEX" | "PRNEX_PRO");
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !whatsapp || !blueprint) {
      alert("Please enter all details to submit your inquiry.");
      return;
    }

    const price = track === "PRNEX" ? 1899 : 12499; // Standard reference pricing
    const timeline = track === "PRNEX" ? "12 Days" : "20 Days";

    const newInquiry: Inquiry = {
      id: "PRX-" + Math.floor(1000 + Math.random() * 9000),
      name,
      email,
      whatsapp,
      projectType: track,
      idea: idea,
      estimatedPrice: price,
      estimatedTimeline: timeline,
      status: "Reviewing",
      timestamp: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      blueprint: blueprint,
    };

    onInquiryCreated(newInquiry);
    setCheckoutSubmitted(true);
  };

  return (
    <section id="scoper" className="bg-[#fbfbfd] dark:bg-zinc-950 py-24 px-6 relative overflow-hidden border-t border-zinc-200/80 dark:border-zinc-800/80 transition-colors duration-300">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-500/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex p-2 bg-blue-500/10 border border-blue-500/20 dark:border-blue-900/40 rounded-xl text-[#0071e3] dark:text-blue-400 mb-4 items-center gap-1.5 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-4 h-4 fill-blue-500/20" />
            <span>Server-Side Gemini AI Engine</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-5xl text-[#1d1d1f] dark:text-zinc-100 tracking-tight uppercase">
            Corporate PRNEX+
          </h2>
          <p className="font-sans text-[#86868b] dark:text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed mt-2">
            Build high-performance customized blueprints. Input your project scope or corporate system specifications, and our intelligent builder will structure your entire architecture.
          </p>
        </div>

        {checkoutSubmitted ? (
          <div className="bg-white border border-zinc-200 shadow-[0_8px_32px_rgba(0,0,0,0.03)] rounded-3xl p-8 text-center max-w-xl mx-auto flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-sans font-bold text-2xl text-[#1d1d1f] mb-2">Inquiry Logged successfully</h3>
            <p className="font-sans text-sm text-zinc-500 leading-relaxed mb-6">
              Your AI Blueprint has been bound to your local order status. Our lead software engineer will review the architecture and contact you directly on WhatsApp.
            </p>
            <button
              onClick={() => {
                setCheckoutSubmitted(false);
                setBlueprint(null);
                setIdea("");
              }}
              className="px-6 py-2.5 rounded-full bg-[#1d1d1f] text-white font-sans font-semibold text-xs sm:text-sm hover:bg-black transition-all duration-200"
            >
              Scope Another System
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Control Panel (Form + Presets) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="glass-premium shadow-3d-premium rounded-3xl p-5">
                <h3 className="font-sans font-bold text-sm text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Library className="w-4 h-4 text-amber-500" />
                  Idea Presets
                </h3>
                <div className="space-y-3">
                  {TEMPLATES.map((tpl, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleTemplateClick(tpl.title, tpl.desc, tpl.track)}
                      className="w-full text-left p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-100/50 dark:hover:bg-zinc-900 transition-all duration-200 group"
                    >
                      <h4 className="font-sans font-bold text-xs text-zinc-800 dark:text-zinc-200 group-hover:text-[#0071e3] dark:group-hover:text-blue-400 transition-colors">
                        {tpl.title}
                      </h4>
                      <p className="font-sans text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {tpl.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleGenerate} className="glass-premium shadow-3d-premium rounded-3xl p-5 space-y-4">
                <h3 className="font-sans font-bold text-sm text-[#1d1d1f] dark:text-zinc-100 uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                  Design Parameters
                </h3>

                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase block mb-1.5">Project Target</label>
                  <div className="grid grid-cols-2 gap-1 bg-zinc-100 p-1 rounded-lg border border-zinc-200/60">
                    <button
                      type="button"
                      onClick={() => setTrack("PRNEX")}
                      className={`py-1.5 px-2 rounded-md text-[10px] font-sans font-semibold transition-all duration-200 ${
                        track === "PRNEX" ? "bg-white text-[#1d1d1f] shadow-sm" : "text-zinc-500 hover:text-zinc-900"
                      }`}
                    >
                      Student Tier
                    </button>
                    <button
                      type="button"
                      onClick={() => setTrack("PRNEX_PRO")}
                      className={`py-1.5 px-2 rounded-md text-[10px] font-sans font-semibold transition-all duration-200 ${
                        track === "PRNEX_PRO" ? "bg-[#1d1d1f] text-white shadow-sm" : "text-zinc-500 hover:text-zinc-900"
                      }`}
                    >
                      Corporate PRO
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-bold uppercase block mb-1.5">Describe Idea</label>
                  <textarea
                    rows={4}
                    required
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="E.g., An automated Python scraping tool that gathers real estate listings and alerts users via Telegram API..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-xs text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-[#0071e3] focus:bg-white resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !idea.trim()}
                  className="w-full py-3 rounded-full font-sans font-bold text-xs bg-[#a1152a] hover:bg-[#b52037] disabled:bg-zinc-100 disabled:text-zinc-400 text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-sm btn-glow-glass"
                >
                  {loading ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      Structuring Blueprint...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Compile AI Blueprint
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Output Panel (Render Blueprint) */}
            <div className="lg:col-span-8 min-h-[400px]">
              {loading ? (
                <div className="glass-premium shadow-3d-premium rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center space-y-6">
                  {/* Glowing dynamic loader mimicking Apple style */}
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-blue-500/10"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-[#0071e3] border-t-transparent animate-spin"></div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans font-bold text-[#1d1d1f] text-base">PR NEX+ Architecture Engine Active</h4>
                    <p className="font-sans text-xs text-zinc-500 max-w-sm mx-auto leading-normal">
                      Connecting securely to server-side Gemini API. Engineering optimal schemas, dependency trees, and viva scenarios...
                    </p>
                  </div>
                  <div className="flex gap-2 max-w-xs mx-auto flex-wrap justify-center">
                    <span className="text-[9px] font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">Initializing JWT templates</span>
                    <span className="text-[9px] font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">Analyzing CORS security</span>
                    <span className="text-[9px] font-mono text-zinc-600 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200">Synthesizing UML nodes</span>
                  </div>
                </div>
              ) : error ? (
                <div className="bg-rose-50 border border-rose-200 rounded-3xl p-8 text-center text-rose-700">
                  <BadgeAlert className="w-10 h-10 mx-auto mb-4" />
                  <h4 className="font-sans font-bold text-base mb-1">Architecture Pipeline Aborted</h4>
                  <p className="font-sans text-xs text-rose-600 max-w-md mx-auto leading-relaxed">{error}</p>
                </div>
              ) : blueprint ? (
                <div className="space-y-6">
                  {/* Scoped Project Dashboard */}
                  <div className="glass-premium shadow-3d-premium rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                      <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-mono text-emerald-700 uppercase tracking-widest font-bold">
                        Ready to Build
                      </span>
                    </div>

                    <div>
                      <h3 className="font-sans font-black text-2xl text-[#1d1d1f] tracking-tight mb-2">
                        {blueprint.projectName}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-zinc-500 leading-relaxed">
                        {blueprint.summary}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div>
                      <h4 className="font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-1 mb-3">
                        Recommended Stack Configuration
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {blueprint.techStack.map((tech, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-sans font-bold text-zinc-700 bg-zinc-100 border border-zinc-200/60 rounded-lg px-2.5 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Roadmap Phases */}
                    <div>
                      <h4 className="font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-1 mb-4 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-[#0071e3]" />
                        Implementation Phases
                      </h4>
                      <div className="space-y-4">
                        {blueprint.architecture.map((phase, idx) => (
                          <div key={idx} className="flex gap-4 items-start">
                            <span className="w-5 h-5 rounded bg-zinc-150 border border-zinc-200 flex items-center justify-center font-mono text-[10px] font-bold text-zinc-600 flex-shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <div>
                              <h5 className="font-sans font-bold text-xs text-[#1d1d1f]">{phase.phase}</h5>
                              <p className="font-sans text-xs text-zinc-500 mt-1 leading-relaxed">
                                {phase.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Viva Voice Questions */}
                    {blueprint.vivaQuestions && blueprint.vivaQuestions.length > 0 && (
                      <div>
                        <h4 className="font-sans text-[11px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100 pb-1 mb-4 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                          Viva Exam Room ( examiners' targeted QA )
                        </h4>
                        <div className="space-y-4 bg-zinc-50 p-4 rounded-2xl border border-zinc-200/80">
                          {blueprint.vivaQuestions.map((viva, idx) => (
                            <div key={idx} className="space-y-1.5 border-b border-zinc-200 last:border-0 pb-3 last:pb-0">
                              <h5 className="font-sans font-semibold text-xs text-amber-700 flex gap-1.5 items-start">
                                <span className="font-mono text-[10px] text-zinc-400 mt-0.5">Q:</span>
                                {viva.question}
                              </h5>
                              <p className="font-sans text-xs text-zinc-600 leading-relaxed pl-4 flex gap-1.5 items-start">
                                <span className="font-mono text-[10px] text-emerald-600 mt-0.5 font-bold">A:</span>
                                {viva.answer}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Submission checkout inside blueprint */}
                  <form onSubmit={handleCheckoutSubmit} className="glass-card rounded-3xl p-6 space-y-4 shadow-3d-premium">
                    <h4 className="font-sans font-black text-lg text-[#1d1d1f]">
                      Love this structure? Let us build it.
                    </h4>
                    <p className="font-sans text-xs text-zinc-500 leading-normal">
                      Register this blueprint directly as an inquiry ticket. We will construct this exact system, supply the reports/PPTs, and coach you live.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Your Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-[#0071e3]"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-[#0071e3]"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="WhatsApp Number"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-800 focus:outline-none focus:border-[#0071e3]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#a1152a] hover:bg-[#b52037] text-white font-sans font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm btn-glow-glass"
                    >
                      Log Inquiry Status Ticket
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-white border border-zinc-200 shadow-sm rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center space-y-4">
                  <Sparkles className="w-10 h-10 text-blue-500/30 fill-blue-500/5" />
                  <div className="space-y-1">
                    <h4 className="font-sans font-bold text-zinc-400 text-base">Architect System Idle</h4>
                    <p className="font-sans text-xs text-zinc-500 max-w-sm mx-auto leading-normal">
                      Select an Idea Preset or type your custom description in the parameter controller to build a tailored architecture instantly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
