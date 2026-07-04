import { Laptop, PhoneCall, Code, Sparkles, HelpCircle, FileText } from "lucide-react";
import Logo from "./Logo";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openInquiries: () => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  openInquiries, 
}: NavbarProps) {
  const navItems = [
    { id: "hero", label: "Overview", icon: Laptop },
    { id: "offerings", label: "Offerings", icon: Code },
    { id: "estimator", label: "Cost Calculator", icon: FileText },
    { id: "scoper", label: "AI Blueprint", icon: Sparkles },
    { id: "coach", label: "Viva Coach", icon: HelpCircle },
  ];

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl backdrop-blur-md bg-white/70 border border-zinc-200/80 rounded-full px-6 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-300">
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div 
          onClick={() => setActiveTab("hero")} 
          className="cursor-pointer"
        >
          <Logo className="w-8 h-8" />
        </div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-sans font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-[#1d1d1f] text-white shadow-[0_4px_12px_rgba(0,0,0,0.1)] font-semibold"
                    : "text-zinc-500 hover:text-[#1d1d1f] hover:bg-zinc-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={openInquiries}
            className="px-3.5 py-1.5 rounded-full text-xs font-sans font-bold text-zinc-800 bg-white border border-zinc-200 hover:bg-zinc-50 transition-all duration-200 shadow-sm cursor-pointer"
          >
            Track Status
          </button>
          
          <a
            href="https://wa.me/918608436540"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-sans font-semibold bg-[#0071e3] hover:bg-[#0077ed] text-white shadow-[0_4px_12px_rgba(0,113,227,0.25)] transition-all duration-300"
          >
            <PhoneCall className="w-3 h-3" />
            <span className="hidden sm:inline">Connect</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
