"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type StatusType = "idle" | "processing" | "listening" | "success" | "error";

interface StatusOrbProps {
  status: StatusType;
  size?: "sm" | "md" | "lg";
  className?: string;
  showPulse?: boolean;
}

export default function StatusOrb({ 
  status, 
  size = "md", 
  className,
  showPulse = true 
}: StatusOrbProps) {
  
  // Configuration for visual states
  const config = {
    idle: {
      color: "bg-[#6F6F85]",
      glow: "shadow-[0_0_10px_rgba(111,111,133,0.3)]",
      animation: { scale: 1 }
    },
    processing: {
      color: "bg-[#7C4DFF]", // Ghost Purple
      glow: "shadow-[0_0_20px_rgba(124,77,255,0.6)]",
      animation: { scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }
    },
    listening: {
      color: "bg-[#3B82F6]", // Electric Blue
      glow: "shadow-[0_0_20px_rgba(59,130,246,0.6)]",
      animation: { scale: [1, 1.1, 1] }
    },
    success: {
      color: "bg-[#4CAF50]",
      glow: "shadow-[0_0_15px_rgba(76,175,80,0.5)]",
      animation: { scale: 1 }
    },
    error: {
      color: "bg-[#FF4444]",
      glow: "shadow-[0_0_15px_rgba(255,68,68,0.5)]",
      animation: { x: [0, -2, 2, -2, 2, 0] }
    }
  };

  const sizeClasses = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4"
  };

  const currentState = config[status];

  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      {/* Outer Pulse Ring */}
      {showPulse && (status === "processing" || status === "listening") && (
        <motion.div
          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          className={cn(
            "absolute inset-0 rounded-full",
            currentState.color
          )}
        />
      )}

      {/* Core Orb */}
      <motion.div
        animate={currentState.animation}
        transition={{ 
          duration: status === "error" ? 0.3 : 1.5, 
          repeat: status === "error" ? 0 : Infinity,
          ease: "easeInOut" 
        }}
        className={cn(
          "rounded-full transition-colors duration-300",
          sizeClasses[size],
          currentState.color,
          currentState.glow
        )}
      />
    </div>
  );
}