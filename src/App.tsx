import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Offerings from "./components/Offerings";
import CostEstimator from "./components/CostEstimator";
import AIScoper from "./components/AIScoper";
import VivaCoach from "./components/VivaCoach";
import ContactSection from "./components/ContactSection";
import InquiryDashboard from "./components/InquiryDashboard";
import ScrollProgress from "./components/ScrollProgress";
import { Inquiry } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState("hero");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showInquiries, setShowInquiries] = useState(false);
  const [isScrollingByClick, setIsScrollingByClick] = useState(false);

  // Remove theme toggle, always force clean light glass-morphism mode
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  // Load inquiries from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("prnex_inquiries");
    if (stored) {
      try {
        setInquiries(JSON.parse(stored));
      } catch (err) {
        console.error("Failed to parse local tickets:", err);
      }
    }
  }, []);

  // Sync inquiries with LocalStorage
  const handleInquiryCreated = (newInq: Inquiry) => {
    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    localStorage.setItem("prnex_inquiries", JSON.stringify(updated));
  };

  // Sync active section with scroll position
  useEffect(() => {
    if (isScrollingByClick) return;

    const sectionIds = ["hero", "offerings", "estimator", "scoper", "coach", "contact"];
    const observers = sectionIds.map(id => {
      const element = document.getElementById(id);
      if (!element) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isScrollingByClick) {
            setActiveTab(id);
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px"
        }
      );
      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach(obs => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, [isScrollingByClick]);

  // Smooth scroll handler
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsScrollingByClick(true);
    
    // Smooth scroll to the section
    if (tabId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setIsScrollingByClick(false), 850);
    } else {
      const element = document.getElementById(tabId);
      if (element) {
        const offset = 80; // offset for the floating navbar
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
        setTimeout(() => setIsScrollingByClick(false), 850);
      }
    }
  };

  return (
    <>
      <div className="bg-[#fbfbfd] text-[#1d1d1f] min-h-screen selection:bg-[#a1152a]/15 selection:text-[#a1152a] font-sans antialiased scroll-smooth overflow-x-hidden relative">
        {/* Ambient Glassmorphic Background Blur Spheres */}
        <div className="absolute top-[-10%] left-[-10%] w-[50rem] h-[50rem] rounded-full bg-rose-200/20 blur-[120px] pointer-events-none z-0" />
        <div className="absolute top-[30%] right-[-10%] w-[60rem] h-[60rem] rounded-full bg-amber-200/20 blur-[130px] pointer-events-none z-0" />
        <div className="absolute bottom-[10%] left-[-10%] w-[55rem] h-[55rem] rounded-full bg-blue-100/25 blur-[120px] pointer-events-none z-0" />
        
        <div className="w-full relative z-10">
          {/* Translucent Sticky Navbar */}
          <Navbar 
            activeTab={activeTab} 
            setActiveTab={handleTabChange} 
            openInquiries={() => setShowInquiries(true)} 
          />

          {/* Premium Visual Scroll Progress Indicator dots/line on the right side */}
          <ScrollProgress activeSection={activeTab} onSectionClick={handleTabChange} />

          {/* Main Single Page Layout */}
          <main className="space-y-0">
            {/* Cinematic Hero Block */}
            <section id="hero">
              <Hero onGetStarted={handleTabChange} />
            </section>

            {/* Dynamic Service Grid (Bento style) */}
            <section id="offerings">
              <Offerings onSelectTab={handleTabChange} />
            </section>

            {/* Interactive Scope & Cost Calculator */}
            <section id="estimator">
              <CostEstimator 
                onInquiryCreated={handleInquiryCreated} 
                setActiveTab={handleTabChange} 
              />
            </section>

            {/* Server-Side AI Architectural Scoper */}
            <section id="scoper">
              <AIScoper 
                onInquiryCreated={handleInquiryCreated} 
                setActiveTab={handleTabChange} 
              />
            </section>

            {/* Interactive Line-by-Line Viva Prep Coach */}
            <section id="coach">
              <VivaCoach />
            </section>

            {/* Contact and Direct Channels */}
            <section id="contact">
              <ContactSection />
            </section>
          </main>

          {/* Slide-in Overlay Order Tracker */}
          {showInquiries && (
            <InquiryDashboard 
              inquiries={inquiries} 
              onClose={() => setShowInquiries(false)} 
            />
          )}
        </div>
      </div>
    </>
  );
}
