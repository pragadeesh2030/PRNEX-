import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface MagneticProps {
  children: React.ReactElement;
  range?: number;
  strength?: number;
  className?: string;
}

export default function Magnetic({ children, range = 50, strength = 0.35, className = "inline-block" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Create spring-backed motion values for high-performance, silky-smooth animations
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate the center position of the element
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Calculate distance from center to cursor
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Check if the cursor is within the magnetic range
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    if (distance < range) {
      // Pull element toward cursor based on strength
      x.set(distanceX * strength);
      y.set(distanceY * strength);
    } else {
      // Return to original center position if cursor moves away
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <motion.div
        style={{ x: springX, y: springY }}
      >
        {children}
      </motion.div>
    </div>
  );
}
