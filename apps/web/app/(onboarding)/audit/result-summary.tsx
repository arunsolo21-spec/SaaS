"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BarChart3, Mic2, ArrowRight } from "lucide-react";

interface ResultSummaryProps {
  level: number;
  onProceed: () => void;
}

export default function ResultSummary({ level, onProceed }: ResultSummaryProps) {
  // Determine text based on level (1-10)
  const getLevelLabel = (lvl: number) => {
    if (lvl >= 8) return { label: "Elite Expert", color: "text-[#7C4DFF]" };
    if (lvl >= 5) return { label: "Intermediate", color: "text-[#3B82F6]" };
    return { label: "Foundational", color: "text-[#4CAF50]" };
  };

  const status = getLevelLabel(level);

  return (
    <div className="w-full max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-12 rounded-3xl border-[#2A2A35] relative overflow-hidden"
      >
        {/* Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#7C4DFF]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="h-20 w-20 rounded-full bg-[#161622] border border-[#2A2A35] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(124,77,255,0.2)]">
            <ShieldCheck className="h-10 w-10 text-[#7C4DFF]" />
          </div>

          <h2 className="text-[#A1A1B3] text-sm uppercase tracking-widest font-bold mb-2">
            Audit Complete
          </h2>
          
          <h1 className="text-5xl md:text-7xl font-bold text-[#E6E6EB] mb-4 tracking-tighter">
            Level {level}<span className="text-[#2A2A35] text-4xl">.0</span>
          </h1>
          
          <div className={`inline-block px-4 py-1.5 rounded-full bg-[#111118] border border-[#2A2A35] ${status.color} font-medium text-sm mb-10`}>
            {status.label} Status Calibrated
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 w-full mb-10">
            <div className="bg-[#161622] p-4 rounded-xl border border-[#2A2A35]">
              <div className="text-[#6F6F85] text-xs mb-1">Technical Accuracy</div>
              <div className="text-[#E6E6EB] font-bold text-xl">84%</div>
            </div>
            <div className="bg-[#161622] p-4 rounded-xl border border-[#2A2A35]">
              <div className="text-[#6F6F85] text-xs mb-1">Time Efficiency</div>
              <div className="text-[#E6E6EB] font-bold text-xl">Top 12%</div>
            </div>
          </div>

          <p className="text-[#A1A1B3] max-w-sm mx-auto mb-8 leading-relaxed">
            Your profile has been synchronized. The AI interviewer has adjusted its difficulty to match your verified status.
          </p>

          <button
            onClick={onProceed}
            className="group relative w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#3B82F6] to-[#7C4DFF] text-white rounded-xl font-bold transition-all hover:shadow-[0_0_40px_rgba(124,77,255,0.3)] hover:scale-[1.02]"
          >
            <Mic2 className="h-5 w-5" />
            <span>Enter Neural Voice Stage</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}