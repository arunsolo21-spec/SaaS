"use client";

import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/shared/AppSidebar";

interface ConsoleShellProps {
  children: ReactNode;
}

export function ConsoleShell({ children }: ConsoleShellProps) {
  // Mobile Sidebar State (sheet/drawer)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Desktop Sidebar State (toggle open/close)
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);

  // Route Detection
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#000000] text-slate-900 dark:text-white transition-colors duration-500 font-sans antialiased overflow-x-hidden relative">
      {/* --- BACKGROUND LAYERS --- */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-sky-100/40 via-white/50 to-white/80 dark:from-[#1a0b2e] dark:via-[#000000] dark:to-[#000000] pointer-events-none z-0 transition-colors duration-500" />
      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-[100vw] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-400/15 via-sky-200/5 to-transparent dark:from-[#7C4DFF]/15 dark:via-[#7C4DFF]/5 dark:to-transparent blur-[120px] pointer-events-none z-0 transition-colors duration-500" />
      <div className="fixed inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] dark:opacity-[0.04] mix-blend-overlay pointer-events-none z-0" />

      {/* --- HAMBURGER BUTTONS REMOVED --- */}
      {/* You already have HomeNav floating bar, so these are duplicate */}

      {/* --- 2. SIDEBAR SYSTEM --- */}
      <AppSidebar
        mobileOpen={isMobileMenuOpen}
        setMobileOpen={setIsMobileMenuOpen}
        desktopOpen={isDesktopMenuOpen}
        setDesktopOpen={setIsDesktopMenuOpen}
      />

      {/* --- 3. MAIN CONTENT AREA --- */}
      <main
        className={`
          relative z-10 flex-1 min-h-screen transition-all duration-300
          ${isHomePage ? "pl-0" : isDesktopMenuOpen ? "pl-0 md:pl-20" : "pl-0 md:pl-0"}
        `}
      >
        <div
          className={`
            w-full mx-auto
            ${isHomePage ? "p-0" : "max-w-7xl p-4 md:p-8 lg:p-12 pt-20 md:pt-12"}
          `}
        >
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}