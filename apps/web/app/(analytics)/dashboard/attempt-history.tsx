"use client";

import { motion } from "framer-motion";
import { Play, Calendar, Clock, ArrowUpRight, BarChart2 } from "lucide-react";

// Mock Data Type
export type Attempt = {
  id: string;
  role: string;
  date: string;
  duration: string;
  score: number;
  improvement: number; // Percentage change from last time
  tags: string[];
};

interface AttemptHistoryProps {
  attempts: Attempt[];
}

export default function AttemptHistory({ attempts }: AttemptHistoryProps) {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[#E6E6EB] text-lg font-medium flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#3B82F6]" />
          Neural Logs
        </h3>
        <button className="text-xs text-[#6F6F85] hover:text-[#E6E6EB] transition-colors uppercase tracking-wider">
          View Full Archive
        </button>
      </div>

      <div className="grid gap-4">
        {attempts.map((attempt, index) => (
          <motion.div
            key={attempt.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-[#111118] border border-[#2A2A35] rounded-xl p-5 hover:bg-[#161622] hover:border-[#3B82F6]/30 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              
              {/* Left: Info */}
              <div className="flex items-start gap-4">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center border
                  ${attempt.score >= 8 
                    ? "bg-[#4CAF50]/10 border-[#4CAF50]/30 text-[#4CAF50]" 
                    : attempt.score >= 5 
                      ? "bg-[#FFB020]/10 border-[#FFB020]/30 text-[#FFB020]"
                      : "bg-[#FF4444]/10 border-[#FF4444]/30 text-[#FF4444]"
                  }
                `}>
                  <span className="font-bold font-mono">{attempt.score}</span>
                </div>
                
                <div>
                  <h4 className="text-[#E6E6EB] font-medium group-hover:text-white transition-colors">
                    {attempt.role} Simulation
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-[#6F6F85]">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {attempt.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {attempt.duration}
                    </span>
                  </div>
                </div>
              </div>

              {/* Middle: Tags */}
              <div className="hidden md:flex items-center gap-2">
                {attempt.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 rounded text-[10px] uppercase tracking-wide bg-[#1A1A24] text-[#A1A1B3] border border-[#2A2A35]">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Right: Action */}
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-[#6F6F85] text-[10px] uppercase tracking-wider mb-0.5">Growth</div>
                  <div className="flex items-center gap-1 text-[#4CAF50] text-sm font-bold">
                    <ArrowUpRight className="h-3 w-3" />
                    +{attempt.improvement}%
                  </div>
                </div>
                
                <button className="h-10 w-10 rounded-full bg-[#1A1A24] flex items-center justify-center text-[#E6E6EB] group-hover:bg-[#3B82F6] group-hover:text-white transition-all">
                  <Play className="h-4 w-4 fill-current" />
                </button>
              </div>
            </div>
            
            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#3B82F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}