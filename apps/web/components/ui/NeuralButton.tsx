"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface NeuralButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: React.ElementType;
  iconPosition?: "left" | "right";
}

export default function NeuralButton({
  children,
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  icon: Icon,
  iconPosition = "right",
  disabled,
  ...props
}: NeuralButtonProps) {
  
  // Style Definitions
  const variants = {
    primary: "bg-[#E6E6EB] text-black hover:bg-white border-transparent hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]",
    secondary: "bg-[#111118] text-[#E6E6EB] border border-[#2A2A35] hover:border-[#7C4DFF] hover:text-white",
    ghost: "bg-transparent text-[#A1A1B3] hover:text-[#E6E6EB] hover:bg-[#161622]",
    danger: "bg-[#111118] text-[#FF4444] border border-[#FF4444]/30 hover:bg-[#FF4444]/10 hover:border-[#FF4444]"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      disabled={disabled || isLoading}
      className={cn(
        "relative inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {/* Content Wrapper */}
      <span className="flex items-center gap-2 relative z-10">
        {isLoading && (
          <Loader2 className="h-4 w-4 animate-spin" />
        )}
        
        {!isLoading && Icon && iconPosition === "left" && (
          <Icon className={cn("h-4 w-4", size === "lg" && "h-5 w-5")} />
        )}
        
        <span>{children}</span>

        {!isLoading && Icon && iconPosition === "right" && (
          <Icon className={cn("h-4 w-4 transition-transform group-hover:translate-x-1", size === "lg" && "h-5 w-5")} />
        )}
      </span>

      {/* Primary Gradient Glow (Hidden unless primary) */}
      {variant === "primary" && (
        <div className="absolute inset-0 -z-10 rounded-xl bg-white/20 blur-md opacity-0 hover:opacity-100 transition-opacity" />
      )}
    </motion.button>
  );
}