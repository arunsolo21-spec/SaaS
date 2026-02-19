"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  ShieldCheck, 
  Cpu, 
  Mic2, 
  Clock, 
  TrendingUp,
  UserCheck,
  Sun,
  Moon
} from "lucide-react";
import { ConsoleShell } from "@/components/layout/ConsoleShell"; // <--- 1. IMPORT THE SHELL

// --- MOTION CONFIGURATION ---
const TIMING = {
  duration: 0.6,
  stagger: 0.1,
  ease: [0.22, 1, 0.36, 1]
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: TIMING.ease } 
  }
};

const staggerContainer = {
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

export default function LandingPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [hoveredPhilosophy, setHoveredPhilosophy] = useState<number | null>(null);
  const [hoveredModule, setHoveredModule] = useState<number | null>(null);

  // Toggle Logic
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    // 2. WRAP EVERYTHING IN CONSOLESHELL
    // This injects the Hamburger (Mobile) and Glassy Floating Icons (Desktop) automatically
    <ConsoleShell>
      
      {/* Main Container: 
          - Removed 'min-h-screen' (Shell handles it)
          - Kept 'w-full' and relative positioning
      */}
      <div className="w-full relative">
        
        {/* --- DYNAMIC BACKGROUNDS (Your Pro Design) --- */}
        {/* 1. Base Gradient Mix */}
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_center,_var(--tw-gradient-stops))] from-sky-100/40 via-white to-white dark:from-[#1a0b2e] dark:via-[#000000] dark:to-[#000000] pointer-events-none z-0 transition-colors duration-500" />
        
        {/* 2. The Ghost Light */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[100vw] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-400/20 via-sky-200/5 to-transparent dark:from-[#7C4DFF]/15 dark:via-[#7C4DFF]/5 dark:to-transparent blur-[120px] pointer-events-none z-0 transition-colors duration-500" />
        
        {/* 3. Noise Texture */}
        <div className="fixed inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] dark:opacity-[0.04] mix-blend-overlay pointer-events-none z-0" />


        {/* --- NAVBAR --- */}
        {/* Adjusted padding to avoid overlapping the Desktop Floating Glass Bar */}
        <nav className="relative z-50 w-full max-w-6xl mx-auto px-6 py-4 md:py-10 flex items-center justify-end md:justify-between">
          
          {/* LEFT SIDE: Hidden on Mobile (Collision with Hamburger), Hidden on Desktop (Redundant with Floating Bar)
              We keep an empty div to maintain spacing if needed, or remove it. 
              Here I removed the text so the Floating Bar owns the branding. 
          */}
          <div className="hidden md:block"></div> 
          
          {/* RIGHT SIDE: Theme & Login (Always Visible) */}
          <div className="flex items-center gap-6">
              {/* Theme Toggle */}
              <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-full text-slate-500 dark:text-[#A1A1B3] hover:bg-slate-200 dark:hover:bg-[#161622] transition-all"
              >
                  {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Premium Login Button */}
              <Link href="/login" className="group relative py-2">
              <span className="text-sm font-medium text-slate-500 dark:text-[#A1A1B3] group-hover:text-slate-900 dark:group-hover:text-[#E6E6EB] transition-colors duration-200">
                  Log In
              </span>
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-900 dark:bg-[#E6E6EB] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out origin-center" />
              </Link>
          </div>
        </nav>


        <main className="relative z-10 w-full flex flex-col items-center">
          
          {/* --- HERO SECTION --- */}
          <section className="w-full max-w-4xl mx-auto px-6 pt-12 md:pt-24 pb-40 text-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              {/* Badge */}
              <motion.div variants={fadeUp} className="mb-10 flex justify-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#111118]/80 border border-slate-200 dark:border-[#7C4DFF]/20 shadow-sm dark:shadow-[0_0_30px_rgba(124,77,255,0.1)] backdrop-blur-md transition-colors duration-500">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 dark:bg-[#7C4DFF] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500 dark:bg-[#7C4DFF]"></span>
                  </span>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-slate-700 dark:text-[#E6E6EB]">
                    VVIP Neural Engine v1.0
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1 
                variants={fadeUp}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.05] text-slate-900 dark:text-white transition-colors duration-500"
              >
                Technical Interviews, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-slate-900 via-slate-800 to-sky-500/50 dark:from-[#E6E6EB] dark:via-[#E6E6EB] dark:to-[#7C4DFF]/50">
                  Evaluated Properly.
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p 
                variants={fadeUp}
                className="text-xl text-slate-500 dark:text-[#A1A1B3] max-w-2xl mx-auto leading-relaxed mb-12 font-light transition-colors duration-500"
              >
                A structured interview evaluation system that measures how you think, explain, and respond — not how well you memorize answers.
              </motion.p>

              {/* Buttons */}
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <Link href="/login">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-8 py-4 bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black rounded-full font-bold text-lg shadow-xl dark:shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all flex items-center gap-3 overflow-hidden"
                  >
                    <span className="relative z-10">Start Assessment</span>
                    <ArrowRight className="h-4 w-4 relative z-10 transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </Link>
                
                <button className="group relative py-2">
                  <span className="text-lg font-medium text-slate-500 dark:text-[#6F6F85] group-hover:text-slate-900 dark:group-hover:text-[#E6E6EB] transition-colors duration-200">
                    How It Works
                  </span>
                </button>
              </motion.div>
            </motion.div>
          </section>


          {/* --- WHY THIS EXISTS --- */}
          <section className="w-full max-w-5xl mx-auto px-6 mb-48">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start"
            >
              <motion.div variants={fadeUp} className="pt-4">
                <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-[#E6E6EB] transition-colors duration-500">Why This Exists</h2>
                <p className="text-lg text-slate-500 dark:text-[#A1A1B3] leading-[1.8] transition-colors duration-500">
                  Most interview preparation tools train you to <strong className="text-slate-900 dark:text-white">sound right</strong>. 
                  This system is built to evaluate whether you <strong className="text-slate-900 dark:text-white">are right</strong> — clearly, consistently, and under pressure.
                </p>
              </motion.div>

              {/* Right Side: Philosophy Cards */}
              <div 
                className="space-y-4"
                onMouseLeave={() => setHoveredPhilosophy(null)}
              >
                {[
                  { title: "Structure & Clarity", desc: "How clearly you communicate technical ideas." },
                  { title: "Adaptive Response", desc: "How you respond when questions change." },
                  { title: "Measurable Performance", desc: "The goal is data, not just practice.", highlight: true }
                ].map((card, i) => (
                  <motion.div 
                    key={i}
                    variants={fadeUp}
                    onMouseEnter={() => setHoveredPhilosophy(i)}
                    whileHover={{ y: -6 }}
                    whileTap={{ y: -2 }}
                    animate={{ 
                      opacity: hoveredPhilosophy !== null && hoveredPhilosophy !== i ? 0.5 : 1,
                    }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={`
                      group p-8 rounded-2xl border transition-all duration-300 cursor-default
                      ${card.highlight 
                        // Highlight: Light Mode (Sky Blue) vs Dark Mode (Ghost Purple)
                        ? "bg-sky-50 dark:bg-[#0A0A0E] border-sky-200 dark:border-[#7C4DFF]/20 shadow-lg shadow-sky-100 dark:shadow-none hover:border-sky-400 dark:hover:border-[#7C4DFF]/50" 
                        : "bg-white dark:bg-[#050505] border-slate-200 dark:border-[#161622] hover:border-slate-300 dark:hover:border-[#2A2A35]"
                      }
                    `}
                  >
                    <h3 className={`text-base font-bold mb-2 transition-colors ${
                      card.highlight 
                        ? 'text-sky-600 dark:text-[#D8B4FE]' 
                        : 'text-slate-900 dark:text-[#E6E6EB]'
                    }`}>
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-[#6F6F85] group-hover:text-slate-600 dark:group-hover:text-[#A1A1B3] transition-colors">
                      {card.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>


          {/* --- SYSTEM EVALUATION (Modules) --- */}
          <section className="w-full max-w-6xl mx-auto px-6 mb-48 relative">
            
            {/* Subtle Mid-page Glow (Sky Blue vs Purple) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-sky-200/20 dark:bg-[#7C4DFF]/5 blur-[150px] pointer-events-none -z-10 transition-colors duration-500" />

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center mb-24"
            >
              <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-[#E6E6EB] transition-colors duration-500">What the System Evaluates</h2>
              <p className="text-slate-500 dark:text-[#6F6F85] transition-colors duration-500">Core evaluation modules designed to mirror reality.</p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              onMouseLeave={() => setHoveredModule(null)}
            >
              {[
                { icon: ShieldCheck, title: "Identity Verification", desc: "Ensure assessments reflect your real background." },
                { icon: Cpu, title: "Technical Depth", desc: "Questions adapt based on your responses, exposing gaps." },
                { icon: Mic2, title: "Communication Clarity", desc: "Spoken responses are analyzed for structure and confidence." },
                { icon: Clock, title: "Decision Timing", desc: "Assesses clarity versus hesitation in problem-solving." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeUp}
                  onMouseEnter={() => setHoveredModule(i)}
                  whileHover={{ y: -8 }}
                  whileTap={{ y: -2 }}
                  animate={{ 
                    opacity: hoveredModule !== null && hoveredModule !== i ? 0.5 : 1 
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="group p-8 rounded-[2rem] bg-white dark:bg-[#050505] border border-slate-200 dark:border-[#111118] hover:border-sky-300 dark:hover:border-[#7C4DFF]/30 transition-all duration-300 relative overflow-hidden shadow-sm hover:shadow-xl dark:shadow-none"
                >
                  {/* Accent Background Gradient (Sky Blue / Purple) */}
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-50 dark:from-[#7C4DFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    {/* Icon Animation */}
                    <div className="h-14 w-14 rounded-2xl bg-slate-50 dark:bg-[#0A0A0E] flex items-center justify-center mb-8 text-slate-400 dark:text-[#6F6F85] group-hover:text-sky-500 dark:group-hover:text-[#D8B4FE] border border-slate-100 dark:border-[#161622] group-hover:border-sky-200 dark:group-hover:border-[#7C4DFF]/20 transition-all duration-300">
                      <motion.div variants={{ hover: { rotate: 5, scale: 1.05 } }}>
                        <item.icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" />
                      </motion.div>
                    </div>
                    
                    <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-[#E6E6EB] transition-colors">{item.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-[#6F6F85] group-hover:text-slate-600 dark:group-hover:text-[#A1A1B3] transition-colors leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </section>


          {/* --- AUDIENCE & GAINS --- */}
          <section className="w-full max-w-5xl mx-auto px-6 mb-48">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="md:col-span-1"
              >
                <h3 className="text-xl font-bold mb-8 flex items-center gap-3 text-slate-900 dark:text-[#E6E6EB] transition-colors">
                  <UserCheck className="h-5 w-5 text-sky-500 dark:text-[#7C4DFF]" />
                  Who This Is For
                </h3>
                <ul className="space-y-5 text-slate-500 dark:text-[#A1A1B3] text-sm">
                  {[
                    "Candidates preparing for serious interviews", 
                    "Professionals switching roles", 
                    "Engineers wanting honest feedback"
                  ].map((text, i) => (
                    <motion.li key={i} variants={fadeUp} className="flex items-start gap-4 group cursor-default">
                      <span className="text-sky-500 dark:text-[#7C4DFF] mt-0.5 opacity-50 group-hover:opacity-100 transition-opacity">▹</span> 
                      <span className="group-hover:text-slate-900 dark:group-hover:text-[#E6E6EB] transition-colors">{text}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: TIMING.ease }}
                className="md:col-span-2 p-12 rounded-[2.5rem] bg-slate-50 dark:bg-[#08080A] border border-slate-200 dark:border-[#161622] relative overflow-hidden transition-colors duration-500"
              >
                <div className="absolute top-0 right-0 w-96 h-96 bg-sky-200/20 dark:bg-[#7C4DFF]/5 blur-[100px] pointer-events-none" />
                
                <h3 className="text-xl font-bold mb-10 flex items-center gap-3 text-slate-900 dark:text-[#E6E6EB] relative z-10 transition-colors">
                  <TrendingUp className="h-5 w-5 text-sky-500 dark:text-[#7C4DFF]" />
                  What You Gain
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                  {[
                    { title: "Readiness Index", sub: "Clear, metric-based view." },
                    { title: "Evidence of Strength", sub: "Data-backed assessment." }
                  ].map((stat, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ y: -4 }}
                      className="p-6 bg-white dark:bg-[#0E0E12] rounded-2xl border border-slate-100 dark:border-[#1A1A20] shadow-sm dark:shadow-none transition-all duration-300"
                    >
                      <div className="text-slate-900 dark:text-[#E6E6EB] font-bold text-lg mb-2">{stat.title}</div>
                      <div className="text-sm text-slate-500 dark:text-[#6F6F85]">{stat.sub}</div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-10 pt-10 border-t border-slate-200 dark:border-[#1A1A20] text-slate-400 dark:text-[#555] text-sm font-medium tracking-wide">
                  No hype. No generic scoring. Just structured feedback.
                </div>
              </motion.div>
            </div>
          </section>


          {/* --- FINAL CTA --- */}
          <section className="w-full max-w-4xl mx-auto px-6 mb-40">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full p-16 rounded-[3rem] overflow-hidden bg-slate-900 dark:bg-[#0A0A0E] text-center border border-slate-800 dark:border-[#161622] transition-colors duration-500"
            >
              {/* Breathing Glow */}
              <motion.div 
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/20 dark:bg-[#7C4DFF]/10 blur-[120px] pointer-events-none" 
              />
              
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-6 text-white dark:text-[#E6E6EB]">Build Your Interview Profile</h2>
                <p className="text-lg text-slate-300 dark:text-[#A1A1B3] mb-12 max-w-lg mx-auto">
                  Create a structured evaluation profile and track improvement across sessions.
                </p>
                
                <Link href="/signup">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 bg-white text-slate-900 dark:bg-[#E6E6EB] dark:text-black rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                  >
                    Create Profile
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </section>


          {/* --- FOOTER --- */}
          <footer className="w-full py-24 text-center border-t border-slate-200 dark:border-[#111118] transition-colors duration-500">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400 dark:text-[#333] mb-4">One Principle We Follow</p>
              <p className="text-lg text-slate-500 dark:text-[#6F6F85]">
                We do not train answers. <br/>
                <span className="text-slate-400 dark:text-[#A1A1B3]">We evaluate performance.</span>
              </p>
            </motion.div>
          </footer>

        </main>
      </div>
    </ConsoleShell>
  );
}