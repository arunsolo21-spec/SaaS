"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Terminal, Cpu } from "lucide-react";

export type LogEntry = {
  id: string;
  message: string;
  type: "info" | "success" | "warning";
  timestamp: string;
};

interface ProcessingStatusProps {
  logs: LogEntry[];
  progress: number;
}

export default function ProcessingStatus({ logs, progress }: ProcessingStatusProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom as logs arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full glass-panel rounded-xl overflow-hidden flex flex-col h-[400px]">
      {/* Header */}
      <div className="h-12 border-b border-[#2A2A35] bg-[#111118] flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#7C4DFF]" />
          <span className="text-xs font-mono text-[#A1A1B3] uppercase tracking-wider">
            Neural Feed v1.0
          </span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-xs text-[#6F6F85]">{progress}% Processed</span>
           <div className="w-24 h-1 bg-[#2A2A35] rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-[#7C4DFF]"
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               transition={{ ease: "linear" }}
             />
           </div>
        </div>
      </div>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-3 bg-black/50 scrollbar-hide"
      >
        {logs.map((log) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3"
          >
            <span className="text-[#6F6F85] text-xs mt-1 shrink-0">
              [{log.timestamp}]
            </span>
            <div className="flex-1">
              <span className={`
                ${log.type === 'success' ? 'text-[#4CAF50]' : ''}
                ${log.type === 'warning' ? 'text-[#FFB020]' : ''}
                ${log.type === 'info' ? 'text-[#A1A1B3]' : ''}
              `}>
                {log.type === 'success' && "✔ "}
                {log.message}
              </span>
            </div>
          </motion.div>
        ))}
        
        {progress < 100 && (
          <motion.div 
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex items-center gap-2 text-[#7C4DFF] mt-4"
          >
            <Cpu className="h-4 w-4" />
            <span className="text-xs">Neural Engine Analyzing...</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}