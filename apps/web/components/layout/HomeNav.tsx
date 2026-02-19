"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Cpu, 
  Mic2, 
  Lock,
  Sparkles
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { cn } from "@/lib/utils";

// DEV SWITCH: Set to false to enable real progression locking
const FORCE_UNLOCK = true; 

export function HomeNav() {
  const { resume, profile, scores } = useUserStore();

  const hasResume = !!resume;
  const hasRole = !!profile?.targetRole;
  const hasAudit = scores.mcq !== null;

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, locked: false },
    { name: "Identity Audit", href: "/resume", icon: FileText, locked: false },
    { name: "Target Role", href: "/role-selection", icon: Briefcase, locked: FORCE_UNLOCK ? false : !hasResume },
    { name: "Technical Grid", href: "/audit", icon: Cpu, locked: FORCE_UNLOCK ? false : !hasRole },
    { name: "Neural Voice", href: "/interview/start", icon: Mic2, locked: FORCE_UNLOCK ? false : !hasAudit },
  ];

  return (
    // VISIBILITY: Hidden on mobile (md:flex only)
    // ANIMATION: Slides down from top
    <motion.div 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 items-center gap-2 p-2 rounded-2xl bg-white/80 dark:bg-[#0A0A0E]/80 backdrop-blur-xl border border-slate-200 dark:border-[#1A1A20] shadow-2xl shadow-sky-500/10 dark:shadow-[#7C4DFF]/10"
    >
      {/* Home Logo */}
      <Link 
        href="/"
        className="h-10 w-10 bg-sky-50 dark:bg-[#111118] border border-sky-100 dark:border-[#2A2A35] rounded-xl flex items-center justify-center mr-2 group hover:scale-105 transition-transform"
      >
        <Sparkles className="h-5 w-5 text-sky-500 dark:text-[#7C4DFF] group-hover:rotate-180 transition-transform duration-500" />
      </Link>

      {/* Divider */}
      <div className="h-6 w-[1px] bg-slate-200 dark:bg-[#2A2A35] mx-2" />

      {/* Navigation Icons */}
      {navItems.map((item) => {
        const isLocked = item.locked;
        return (
          <Link
            key={item.href}
            href={isLocked ? "#" : item.href}
            className={cn(
              "relative group flex items-center justify-center h-10 w-10 rounded-lg transition-all duration-300",
              isLocked 
                ? "opacity-50 cursor-not-allowed" 
                : "hover:bg-slate-100 dark:hover:bg-[#1A1A24] hover:text-sky-600 dark:hover:text-[#D8B4FE] text-slate-500 dark:text-slate-400"
            )}
          >
             <item.icon className="h-5 w-5" />
             
             {/* Hover Label (Tooltip) */}
             <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider bg-slate-900 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none translate-y-[-5px] group-hover:translate-y-0 shadow-lg">
               {item.name}
             </div>

             {/* Lock Icon Overlay */}
             {isLocked && (
               <div className="absolute -top-1 -right-1">
                 <Lock className="h-2 w-2 text-slate-400" />
               </div>
             )}
          </Link>
        );
      })}
    </motion.div>
  );
}