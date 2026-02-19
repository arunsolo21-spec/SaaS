"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GhostGlassProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  intensity?: "low" | "medium" | "high";
}

export default function GhostGlass({
  children,
  className,
  glowOnHover = false,
  intensity = "medium",
  ...props
}: GhostGlassProps) {
  // Opacity maps for different intensities
  const intensityMap = {
    low: "bg-[#111118]/60",
    medium: "bg-[#111118]/80",
    high: "bg-[#111118]",
  };

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden backdrop-blur-xl border border-[#2A2A35]",
        intensityMap[intensity],
        glowOnHover && "group hover:border-[#7C4DFF]/50 transition-colors duration-500",
        className
      )}
      {...props}
    >
      {/* Internal Gradient Glow (Only visible on hover if enabled) */}
      {glowOnHover && (
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(124, 77, 255, 0.08) 0%, transparent 70%)"
          }}
        />
      )}
      
      {/* Content Layer */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}