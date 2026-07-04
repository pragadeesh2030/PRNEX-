export interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = "w-10 h-10", iconOnly = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Exact replica of the uploaded logo icon using precise SVG vector with #ffcb2b and #a1152a */}
      <div 
        className={`relative ${className} rounded-2xl flex items-center justify-center hover:scale-105 transition-transform duration-300 overflow-hidden flex-shrink-0`}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Rounded square background with exact gold-red border */}
          <rect x="2" y="2" width="96" height="96" rx="24" fill="#ffcb2b" stroke="#a1152a" strokeWidth="2.5" />
          {/* Black tilted oval */}
          <g transform="rotate(-30 50 50)">
            <ellipse cx="50" cy="50" rx="36" ry="24" fill="#000000" />
          </g>
          {/* White custom 4-pointed star sparkle in the center-left */}
          <path d="M44 32 C44 44, 40 48, 28 48 C40 48, 44 52, 44 64 C44 52, 48 48, 60 48 C48 48, 44 44, 44 32 Z" fill="#ffffff" />
          {/* White circular dot in the top-right */}
          <circle cx="66" cy="38" r="4.5" fill="#ffffff" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col text-left">
          <span className="font-sans font-black tracking-widest text-[#1d1d1f] dark:text-zinc-100 leading-none text-base uppercase">
            PR NEX<span className="text-[#a1152a] dark:text-amber-400 font-mono font-bold">+</span>
          </span>
          <span className="text-[9px] text-zinc-500 dark:text-zinc-400 font-sans font-semibold tracking-[0.25em] leading-none uppercase mt-1">
            ONE MEETS ONE
          </span>
        </div>
      )}
    </div>
  );
}
