"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Mic2, 
  FileText, 
  Settings2, 
  LogOut, 
  Cpu,
  History
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Command Center",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "New Simulation",
    href: "/role-selection", // Starts the flow
    icon: Mic2,
  },
  {
    label: "Calibration",
    href: "/resume", // Quick access to re-calibrate
    icon: FileText,
  },
  {
    label: "Neural Logs",
    href: "/history", // Mock route for full history
    icon: History,
  }
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-0 top-0 bottom-0 w-20 bg-[#111118]/90 backdrop-blur-xl border-r border-[#2A2A35] flex flex-col items-center py-8 z-40 hidden md:flex"
    >
      {/* Brand Logo (The "Eye") */}
      <div className="mb-12 relative group">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#7C4DFF] flex items-center justify-center shadow-[0_0_20px_rgba(124,77,255,0.3)] group-hover:shadow-[0_0_30px_rgba(124,77,255,0.5)] transition-all duration-500">
          <Cpu className="h-6 w-6 text-white" />
        </div>
        {/* Logo Glow */}
        <div className="absolute inset-0 bg-white/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Navigation Links */}
      <div className="flex-1 w-full flex flex-col items-center gap-6">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="relative w-full flex justify-center group"
            >
              {/* Active Indicator (The "Ghost Light") */}
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#7C4DFF] rounded-r-full shadow-[0_0_15px_rgba(124,77,255,0.8)]"
                />
              )}

              <div className={cn(
                "p-3 rounded-xl transition-all duration-300 relative z-10",
                isActive 
                  ? "bg-[#161622] text-[#E6E6EB]" 
                  : "text-[#6F6F85] hover:text-[#E6E6EB] hover:bg-[#161622]/50"
              )}>
                <Icon className={cn(
                  "h-6 w-6 transition-transform duration-300",
                  isActive ? "scale-100" : "group-hover:scale-110"
                )} />
                
                {/* Tooltip */}
                <span className="absolute left-14 top-1/2 -translate-y-1/2 px-2 py-1 bg-[#161622] border border-[#2A2A35] rounded text-xs text-[#E6E6EB] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Actions */}
      <div className="w-full flex flex-col items-center gap-6">
        <button className="p-3 text-[#6F6F85] hover:text-[#E6E6EB] transition-colors relative group">
          <Settings2 className="h-6 w-6" />
          <span className="absolute left-14 top-1/2 -translate-y-1/2 px-2 py-1 bg-[#161622] border border-[#2A2A35] rounded text-xs text-[#E6E6EB] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            System Config
          </span>
        </button>

        <div className="w-10 h-[1px] bg-[#2A2A35]" />

        <button className="group relative">
          <div className="h-10 w-10 rounded-full bg-[#1A1A24] border border-[#2A2A35] flex items-center justify-center overflow-hidden hover:border-[#FF4444] transition-colors">
            {/* User Avatar Placeholder */}
            <span className="font-bold text-xs text-[#A1A1B3] group-hover:hidden">JD</span>
            <LogOut className="h-4 w-4 text-[#FF4444] hidden group-hover:block" />
          </div>
        </button>
      </div>
    </motion.nav>
  );
}