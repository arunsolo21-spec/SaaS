"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, 
  Zap, 
  Trophy, 
  ArrowUpRight, 
  Activity, 
  BrainCircuit, 
  ChevronRight,
  Play,
  Share2
} from "lucide-react";
import { useRouter } from "next/navigation";

// --- MOCK DATA ---
const KPI_DATA = [
  { label: "Total Sessions", value: 14, icon: Target, trend: "+2 this week" },
  { label: "Day Streak", value: 3, icon: Zap, trend: "Best: 5 days" },
  { label: "Badges Earned", value: 4, icon: Trophy, trend: "Top 12%" },
];

const RECENT_INSIGHTS = [
  { id: 1, text: "Response clarity improved by 8%", time: "2h ago", type: "positive" },
  { id: 2, text: "Hesitation detected in System Design", time: "5h ago", type: "neutral" },
  { id: 3, text: "Vocabulary precision matches Senior Level", time: "1d ago", type: "positive" },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen w-full text-slate-900 dark:text-white pb-20">
      
      {/* 1. HEADER & CONTEXT STRIP */}
      <header className="mb-8 md:mb-10">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            Growth Command
          </h1>
          <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-[#1A1A24] border border-slate-200 dark:border-[#2A2A35] text-xs font-bold uppercase tracking-wider hover:bg-slate-50 dark:hover:bg-[#2A2A35]/80 transition-colors">
            <Share2 className="h-4 w-4" />
            Share Profile
          </button>
        </div>
        
        {/* Context Strip (Animated Entry) */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-500 dark:text-[#6F6F85]"
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Operative: Online
          </span>
          <span className="hidden md:inline text-slate-300 dark:text-[#2A2A35]">|</span>
          <span>Last Evaluation: 2h ago</span>
          <span className="hidden md:inline text-slate-300 dark:text-[#2A2A35]">|</span>
          <span className="text-sky-600 dark:text-[#D8B4FE]">Next Rec: System Design</span>
        </motion.div>
      </header>


      {/* 2. MAIN GRID LAYOUT 
          Mobile: grid-cols-1 (Stacked)
          Desktop: grid-cols-3 (Side by Side)
      */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

        {/* --- LEFT COLUMN (Status & Radar) --- */}
        <div className="space-y-6">
          
          {/* A. STATUS RING CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative p-6 rounded-3xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden group w-full"
          >
            <div className="absolute top-4 right-4 px-2 py-1 rounded-md bg-emerald-100 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/30 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3" />
              Top 12%
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <div className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-[#6F6F85] mb-6">Current Status Level</div>
              
              {/* Animated Ring Component */}
              <div className="relative h-48 w-48 flex items-center justify-center">
                {/* Background Ring */}
                <svg className="absolute inset-0 h-full w-full -rotate-90">
                  <circle cx="96" cy="96" r="88" fill="none" strokeWidth="12" className="stroke-slate-100 dark:stroke-[#161622]" />
                  {/* Active Gradient Ring */}
                  <motion.circle 
                    cx="96" cy="96" r="88" fill="none" strokeWidth="12" strokeLinecap="round"
                    className="stroke-sky-500 dark:stroke-[#7C4DFF]"
                    initial={{ strokeDasharray: "0 1000" }}
                    animate={{ strokeDasharray: `${2 * Math.PI * 88 * 0.64} 1000` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                
                {/* Center Content */}
                <div className="text-center z-10">
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }} 
                     animate={{ opacity: 1, y: 0 }} 
                     transition={{ delay: 0.5 }}
                     className="text-5xl font-bold tracking-tighter text-slate-900 dark:text-white"
                   >
                     6.4
                   </motion.div>
                   <div className="text-xs font-bold text-slate-400 dark:text-[#6F6F85] mt-1">OUT OF 10</div>
                </div>

                {/* Inner Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-sky-500/5 dark:bg-[#7C4DFF]/5 blur-2xl" />
              </div>

              <div className="w-full bg-slate-100 dark:bg-[#161622] h-1.5 rounded-full mt-8 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "64%" }}
                  transition={{ duration: 1.5 }}
                  className="h-full bg-gradient-to-r from-sky-400 to-blue-600 dark:from-[#7C4DFF] dark:to-purple-500"
                />
              </div>
              <div className="flex justify-between w-full mt-2 text-[10px] font-bold text-slate-400 dark:text-[#555] uppercase">
                <span>Level 6</span>
                <span>Level 7</span>
              </div>
            </div>
          </motion.div>

          {/* B. SKILL CONSTELLATION (Radar Chart) */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] h-[320px] relative overflow-hidden w-full">
            <div className="flex items-center gap-2 mb-6">
               <BrainCircuit className="h-4 w-4 text-sky-500 dark:text-[#7C4DFF]" />
               <h3 className="text-sm font-bold text-slate-900 dark:text-white">Skill Constellation</h3>
            </div>

            {/* CHART CONTAINER: Reduced size to h-56 w-56 to prevent collision */}
            <div className="absolute inset-0 flex items-center justify-center pt-2">
               <div className="relative h-56 w-56">
                  
                  {/* Grid Lines */}
                  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-slate-300 dark:text-slate-800">
                     <polygon points="50,10 90,40 80,90 20,90 10,40" fill="none" stroke="currentColor" strokeWidth="1" />
                     <polygon points="50,25 75,45 70,80 30,80 25,45" fill="none" stroke="currentColor" strokeWidth="1" />
                     <line x1="50" y1="50" x2="50" y2="10" stroke="currentColor" strokeWidth="1" />
                     <line x1="50" y1="50" x2="90" y2="40" stroke="currentColor" strokeWidth="1" />
                     <line x1="50" y1="50" x2="80" y2="90" stroke="currentColor" strokeWidth="1" />
                     <line x1="50" y1="50" x2="20" y2="90" stroke="currentColor" strokeWidth="1" />
                     <line x1="50" y1="50" x2="10" y2="40" stroke="currentColor" strokeWidth="1" />
                  </svg>

                  {/* Animated Data Web */}
                  <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[0_0_10px_rgba(124,77,255,0.4)]">
                     <motion.polygon 
                       points="50,10 90,40 80,90 20,90 10,40" 
                       animate={{ points: "50,20 85,45 70,85 30,75 20,40" }} 
                       fill="rgba(124, 77, 255, 0.2)"
                       stroke="#7C4DFF"
                       strokeWidth="2"
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       initial={{ opacity: 0, scale: 0 }}
                       transition={{ delay: 0.5, duration: 1, type: "spring" }}
                     />
                  </motion.svg>
                  
                  {/* Axis Labels */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-600 dark:text-slate-400">Technical</div>
                  <div className="absolute top-[35%] right-0 text-[10px] font-bold text-slate-600 dark:text-slate-400">Speed</div>
                  <div className="absolute bottom-[5%] right-[15%] text-[10px] font-bold text-slate-600 dark:text-slate-400">Clarity</div>
                  <div className="absolute bottom-[5%] left-[15%] text-[10px] font-bold text-sky-600 dark:text-sky-500">Structure</div>
                  <div className="absolute top-[35%] left-0 text-[10px] font-bold text-slate-600 dark:text-slate-400">Confidence</div>
               </div>
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <p className="text-xs text-slate-500 dark:text-[#6F6F85]">
                Improving <span className="text-sky-600 dark:text-[#D8B4FE] font-bold">Structure</span> will accelerate your progress more than raw speed.
              </p>
            </div>
          </div>

        </div>


        {/* --- CENTER COLUMN (KPIs & Insights) --- */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* C. KPI ROW */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {KPI_DATA.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] group hover:border-slate-300 dark:hover:border-[#2A2A35] transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                   <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1A1A24] text-slate-500 dark:text-[#6F6F85] group-hover:text-sky-500 dark:group-hover:text-[#D8B4FE] transition-colors">
                     <kpi.icon className="h-5 w-5 group-hover:rotate-6 transition-transform" />
                   </div>
                   <span className="text-[10px] font-bold bg-slate-100 dark:bg-[#161622] px-2 py-1 rounded text-slate-500 dark:text-[#6F6F85]">
                     {kpi.trend}
                   </span>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                  {kpi.value}
                </div>
                <div className="text-xs font-medium text-slate-400 dark:text-[#6F6F85]">
                  {kpi.label}
                </div>
              </motion.div>
            ))}
          </div>


          {/* D. RIGHT SIDE - SPLIT COLUMN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
            
            {/* INSIGHT FEED */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20]">
              <div className="flex items-center gap-2 mb-6">
                 <Activity className="h-4 w-4 text-sky-500 dark:text-[#7C4DFF]" />
                 <h3 className="text-sm font-bold text-slate-900 dark:text-white">Neural Logs</h3>
              </div>
              
              <div className="space-y-4">
                {RECENT_INSIGHTS.map((insight, i) => (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                    className="flex items-start gap-3 pb-4 border-b border-slate-50 dark:border-[#161622] last:border-0 last:pb-0"
                  >
                    <div className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${insight.type === 'positive' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-[#E6E6EB] leading-snug">
                        {insight.text}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-[#6F6F85] mt-1">
                        {insight.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <button className="w-full mt-6 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:text-[#555] dark:hover:text-[#888] transition-colors">
                View Full Archive
              </button>
            </div>


            {/* NEXT BEST ACTION */}
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 dark:from-[#111118] dark:to-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] overflow-hidden text-white flex flex-col justify-between min-h-[250px]">
               
               {/* Decorative Gradient Blob */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/20 dark:bg-[#7C4DFF]/20 blur-3xl rounded-full pointer-events-none" />

               <div>
                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-bold text-white mb-4">
                   <Zap className="h-3 w-3 fill-current" />
                   Recommended
                 </div>
                 <h3 className="text-xl font-bold mb-2">System Design <br/> Diagnostic</h3>
                 <p className="text-sm text-slate-300 dark:text-[#A1A1B3] leading-relaxed">
                   Your architecture scores are lagging. A 5-minute session will recalibrate your profile.
                 </p>
               </div>

               <button 
                 onClick={() => router.push("/audit")}
                 className="mt-6 w-full py-3 rounded-xl bg-white text-slate-900 font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
               >
                 <Play className="h-4 w-4 fill-current" />
                 Start Session
               </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}