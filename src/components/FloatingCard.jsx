import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { playHoverSound, playDragStartSound } from '../utils/sounds';

export const FloatingCard = ({
  children,
  defaultPosition,
  containerRef,
  isMobile,
  gravityActive = true,
  speedMultiplier = 1,
  title = "TERMINAL",
  badge = "ACTIVE",
  accent = "cyan",
  zIndex = 10,
  style = {}
}) => {
  const cardRef = useRef(null);

  // Randomize floating animation settings for organic feel
  const floatDuration = useRef(Math.random() * 4 + 4); // 4s to 8s
  const floatOffset = useRef(Math.random() * 8 + 8); // 8px to 16px
  const floatDelay = useRef(Math.random() * -5); // negative delay so they don't start in sync

  // Theme styling
  const accentBorder = accent === "cyan" 
    ? "hover:border-[rgba(0,212,255,0.6)] focus:border-[rgba(0,212,255,0.6)]" 
    : "hover:border-[rgba(245,158,11,0.6)] focus:border-[rgba(245,158,11,0.6)]";
  const glowHeader = accent === "cyan" ? "text-brand-cyan glow-cyan" : "text-brand-amber glow-amber";
  const glowBadge = accent === "cyan" 
    ? "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30" 
    : "bg-brand-amber/10 text-brand-amber border-brand-amber/30";

  // Mobile Grid View: Static Stacked Card
  if (isMobile) {
    return (
      <div className="glass-panel rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500/80"></span>
            <span className="w-2 h-2 rounded-full bg-yellow-500/80"></span>
            <span className="w-2 h-2 rounded-full bg-green-500/80"></span>
            <span className={`ml-2 font-semibold tracking-wider ${glowHeader}`}>{title}</span>
          </div>
          {badge && <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${glowBadge}`}>{badge}</span>}
        </div>

        {/* Card Body */}
        <div className="text-slate-300">
          {children}
        </div>
      </div>
    );
  }

  // Desktop Floating & Draggable View
  return (
    <motion.div
      // Floating animation container (outer)
      style={{
        position: 'absolute',
        zIndex: zIndex,
        ...style
      }}
      animate={gravityActive ? {
        y: [0, -floatOffset.current, 0],
      } : {
        // Zero-gravity: faster/more chaotic floating or static depending on selection
        y: [0, -floatOffset.current * 1.5, floatOffset.current * 0.5, 0],
        x: [0, floatOffset.current * 0.5, -floatOffset.current * 0.5, 0],
      }}
      transition={{
        duration: floatDuration.current / (gravityActive ? speedMultiplier : speedMultiplier * 1.2),
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
        delay: floatDelay.current,
      }}
    >
      <motion.div
        // Draggable container (inner)
        ref={cardRef}
        drag
        dragConstraints={containerRef}
        dragElastic={0.05}
        dragMomentum={true}
        onDragStart={() => {
          playDragStartSound();
        }}
        onMouseEnter={() => {
          playHoverSound();
        }}
        whileDrag={{ scale: 1.02, zIndex: 50 }}
        className={`glass-panel w-full rounded-lg overflow-hidden border border-slate-700/50 p-5 flex flex-col gap-4 cursor-grab active:cursor-grabbing select-none ${accentBorder}`}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-xs select-none">
          <div className="flex items-center gap-2">
            {/* Window Dots */}
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border border-slate-700"></span>
            </div>
            <span className={`ml-2 font-semibold tracking-wider font-mono ${glowHeader}`}>{title}</span>
          </div>
          {badge && <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border tracking-widest ${glowBadge}`}>{badge}</span>}
        </div>

        {/* Card Body */}
        <div className="text-slate-300">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};
export default FloatingCard;
