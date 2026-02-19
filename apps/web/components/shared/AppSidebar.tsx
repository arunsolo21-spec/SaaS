"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  Cpu, 
  Mic2, 
  Lock, 
  Sparkles,
  LogOut
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { cn } from "@/lib/utils";

// DEV SWITCH: Unlocks all stages for development
const FORCE_UNLOCK = true; 

interface AppSidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;

  // NEW: desktop toggle support
  desktopOpen?: boolean;
  setDesktopOpen?: (open: boolean) => void;
}

export function AppSidebar({
  mobileOpen = false,
  setMobileOpen,
  desktopOpen = true,
  setDesktopOpen,
}: AppSidebarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/"; // Detects if we are on the Landing Page

  const { resume, profile, scores, logout } = useUserStore();

  // Close sidebar automatically when a link is clicked (Mobile UX)
  const handleLinkClick = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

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

  // --- REUSABLE SIDEBAR CONTENT ---
  const SidebarContent = () => (
    <>
      {/* HEADER: Minimalist Logo Only */}
      <div className="h-24 flex items-center justify-center border-b border-slate-200 dark:border-[#161622] relative">
        <Link 
          href="/" 
          onClick={handleLinkClick}
          className="h-10 w-10 bg-sky-50 dark:bg-[#111118] border border-sky-100 dark:border-[#2A2A35] rounded-xl flex items-center justify-center shadow-sm relative group cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
        >
           {/* Logo Glow Effect */}
           <div className="absolute inset-0 bg-sky-500/20 dark:bg-[#7C4DFF]/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
           {/* Animated Star Icon */}
           <Sparkles className="h-5 w-5 text-sky-500 dark:text-[#7C4DFF] relative z-10 transition-transform duration-500 group-hover:rotate-180" />
        </Link>
      </div>

      {/* BODY: Navigation Links */}
      <nav className="flex-1 py-8 flex flex-col gap-4 px-3 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const isLocked = item.locked;
          
          return (
            <Link 
              key={item.href} 
              href={isLocked ? "#" : item.href}
              onClick={handleLinkClick}
              className={cn(
                "relative group flex items-center justify-center h-12 w-12 mx-auto rounded-xl transition-all duration-300",
                isActive 
                  ? "bg-sky-50 dark:bg-[#1A1A24] border border-sky-100 dark:border-[#2A2A35]" 
                  : "hover:bg-slate-50 dark:hover:bg-[#0A0A0E] border border-transparent",
                isLocked && "opacity-50 cursor-not-allowed hover:bg-transparent"
              )}
            >
              {/* Active Indicator Dot */}
              {isActive && (
                <motion.div 
                  layoutId="activeNavDot"
                  className="absolute -left-2 h-1.5 w-1.5 bg-sky-500 dark:bg-[#7C4DFF] rounded-full shadow-[0_0_10px_rgba(124,77,255,0.5)]" 
                />
              )}

              {/* Icon */}
              <item.icon className={cn(
                "h-5 w-5 transition-transform duration-300",
                isActive 
                  ? "text-sky-600 dark:text-[#D8B4FE] scale-110" 
                  : "text-slate-400 dark:text-[#6F6F85] group-hover:text-slate-600 dark:group-hover:text-[#A1A1B3]",
                !isLocked && "group-hover:rotate-6"
              )} />
              
              {/* Desktop Hover Tooltip */}
              <div className="hidden md:block absolute left-14 ml-2 w-max px-3 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-50 shadow-xl translate-x-[-10px] group-hover:translate-x-0">
                {item.name}
              </div>
              
              {/* Lock Icon Overlay */}
              {isLocked && (
                <div className="absolute -top-1 -right-1 bg-slate-200 dark:bg-[#1A1A20] rounded-full p-0.5 border border-white dark:border-[#000000] z-10 shadow-sm">
                  <Lock className="h-2 w-2 text-slate-500 dark:text-[#6F6F85]" />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* FOOTER: Avatar & Logout */}
      <div className="p-4 border-t border-slate-200 dark:border-[#161622] flex justify-center">
        <div className="group relative">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 dark:from-[#7C4DFF] dark:to-purple-900 shadow-md border-2 border-transparent group-hover:border-slate-200 dark:group-hover:border-[#2A2A35] transition-all" />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-white dark:border-[#111118] rounded-full"></span>
            
            <button 
                onClick={logout}
                className="absolute -top-10 left-1/2 -translate-x-1/2 h-8 w-8 flex items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 opacity-0 group-hover:opacity-100 transition-all pointer-events-none group-hover:pointer-events-auto"
            >
                <LogOut className="h-4 w-4" />
            </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* --- 1. DESKTOP SIDEBAR --- 
          Logic: 
          - Hidden on Mobile (md:flex)
          - Hidden on Home Page (isHomePage ? hidden)
      */}
      <aside className={cn(
        "fixed left-0 top-0 h-screen w-20 bg-white/80 dark:bg-[#050505]/80 border-r border-slate-200 dark:border-[#161622] backdrop-blur-xl z-40 flex-col transition-all duration-300",
        isHomePage ? "hidden" : "hidden md:flex" 
      )}>
        <SidebarContent />
      </aside>

      {/* --- 2. MOBILE SIDEBAR (Drawer) --- 
          Logic:
          - Only works on mobile (md:hidden)
          - Slides in when mobileOpen is true
      */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop Layer - Tap to Close */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen?.(false)}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            
            {/* Sliding Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              // Uses w-20 (80px) for consistent Slim Look
              className="md:hidden fixed top-0 left-0 h-full w-20 bg-white dark:bg-[#0A0A0E] border-r border-slate-200 dark:border-[#1A1A20] z-50 flex flex-col shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}