import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ScrollProgressProps {
  activeSection: string;
  onSectionClick: (id: string) => void;
}

interface SectionItem {
  id: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: "hero", label: "Top Overview" },
  { id: "offerings", label: "Corporate Services" },
  { id: "estimator", label: "PRNEX+ Calculator" },
  { id: "scoper", label: "Corporate Scoper" },
  { id: "coach", label: "Viva Coach" },
  { id: "contact", label: "Direct Support" },
];

export default function ScrollProgress({ activeSection, onSectionClick }: ScrollProgressProps) {
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Compute exact window scroll percentage to draw a real-time active line
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const percentage = (window.scrollY / scrollHeight) * 100;
        setScrollPercentage(percentage);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div 
      id="scroll-progress-sidebar"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center select-none"
    >
      {/* Background track line */}
      <div className="absolute w-[3px] h-[280px] bg-zinc-200 dark:bg-zinc-800/60 rounded-full overflow-hidden">
        {/* Dynamic scroll progress fill line */}
        <motion.div 
          className="w-full bg-[#a1152a] origin-top rounded-full"
          style={{ height: `${scrollPercentage}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      {/* Visual Indicator Dots stacked vertically */}
      <div className="relative flex flex-col justify-between h-[280px] py-2">
        {SECTIONS.map((section, idx) => {
          const isActive = activeSection === section.id;
          const isHovered = hoveredIndex === idx;

          return (
            <div
              key={section.id}
              className="relative flex items-center justify-center w-8 h-8 group"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Apple-style Sliding Text Tooltip Pill */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, x: 20, scale: 0.9 }}
                    animate={{ opacity: 1, x: -12, scale: 1 }}
                    exit={{ opacity: 0, x: 10, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="absolute right-full whitespace-nowrap bg-white/95 dark:bg-zinc-900/95 border border-zinc-200/50 dark:border-zinc-800/50 px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide text-zinc-800 dark:text-zinc-200 shadow-[0_4px_12px_rgba(0,0,0,0.08)] backdrop-blur-md pointer-events-none"
                  >
                    {section.label}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dot Button */}
              <button
                onClick={() => onSectionClick(section.id)}
                className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a1152a] cursor-pointer"
                aria-label={`Scroll to ${section.label}`}
              >
                {/* Core Dot */}
                <motion.span
                  animate={{
                    scale: isActive ? 1.6 : isHovered ? 1.3 : 1,
                    backgroundColor: isActive 
                      ? "#a1152a" 
                      : isHovered 
                        ? "rgba(161, 21, 42, 0.75)" 
                        : "rgba(161, 161, 170, 0.5)"
                  }}
                  className="w-2.5 h-2.5 rounded-full block shadow-sm transition-all duration-200"
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
