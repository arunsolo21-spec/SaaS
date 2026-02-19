"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, 
  MicOff, 
  PhoneOff, 
  MoreHorizontal, 
  Wifi, 
  Activity 
} from "lucide-react";
import { useRouter } from "next/navigation";

// --- TYPES ---
type SessionState = "ai_speaking" | "user_listening" | "ai_thinking" | "completed";

const CONVERSATION_FLOW = [
  {
    text: "Connection established. I've reviewed your background. Let's start with your experience in React.",
    duration: 5000
  },
  {
    text: "That's interesting. Can you tell me about a time you had to optimize a slow component?",
    duration: 6000
  },
  {
    text: "Understood. Now, how would you handle state management in a large scale application?",
    duration: 5000
  }
];

export default function InterviewStage() {
  const router = useRouter();
  
  // State Machine
  const [sessionState, setSessionState] = useState<SessionState>("ai_speaking");
  const [currentStep, setCurrentStep] = useState(0);
  const [isMicMuted, setIsMicMuted] = useState(false);
  
  // "Fake" Audio Visualizer Data
  const [micVolume, setMicVolume] = useState(1);

  // --- SIMULATION LOGIC ---
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (sessionState === "user_listening" && !isMicMuted) {
      interval = setInterval(() => {
        setMicVolume(Math.random() * 0.5 + 1); 
      }, 150);
    } else if (sessionState === "ai_speaking") {
      interval = setInterval(() => {
        setMicVolume(1.1);
        setTimeout(() => setMicVolume(1.0), 500);
      }, 1000);
    } else {
      setMicVolume(1); 
    }

    return () => clearInterval(interval);
  }, [sessionState, isMicMuted]);

  // --- CONVERSATION FLOW CONTROLLER ---
  useEffect(() => {
    if (sessionState === "ai_speaking") {
      const timeout = setTimeout(() => {
        setSessionState("user_listening");
      }, CONVERSATION_FLOW[currentStep].duration);
      return () => clearTimeout(timeout);
    }
  }, [sessionState, currentStep]);

  const handleUserFinishResponse = () => {
    if (sessionState !== "user_listening") return;
    setSessionState("ai_thinking");
    setTimeout(() => {
      if (currentStep < CONVERSATION_FLOW.length - 1) {
        setCurrentStep(prev => prev + 1);
        setSessionState("ai_speaking");
      } else {
        setSessionState("completed");
      }
    }, 3000);
  };

  return (
    // CONTAINER: Added pb-28 for mobile to clear the bottom nav dock
    <div className="relative min-h-[calc(100vh-80px)] w-full bg-slate-50 dark:bg-[#050505] overflow-hidden flex flex-col items-center justify-between py-6 md:py-12 pb-28 md:pb-12 transition-colors duration-500">
      
      {/* BACKGROUNDS */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-slate-100 to-slate-200 dark:from-[#1a1a2e] dark:via-[#000000] dark:to-[#000000] z-0 pointer-events-none opacity-80" />
      <div className="absolute inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] dark:opacity-[0.02] mix-blend-overlay z-0 pointer-events-none" />

      {/* TOP STATUS BAR */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-4 text-[10px] md:text-xs font-mono tracking-widest text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="hidden md:inline">LIVE NEURAL LINK</span>
            <span className="md:hidden">LIVE</span>
          </div>
          <span className="hidden md:inline text-slate-300 dark:text-slate-600">|</span>
          <span className="hidden md:inline">SESSION ID: #8X-92</span>
        </div>

        <div className="flex items-center gap-4 text-[10px] md:text-xs font-mono text-slate-500 dark:text-slate-500">
          <div className="hidden md:flex items-center gap-1.5">
             <Activity className="h-3 w-3" /> <span>24ms</span>
          </div>
          <div className="flex items-center gap-1.5">
             <Wifi className="h-3 w-3" /> <span>Stable</span>
          </div>
        </div>
      </div>

      {/* CENTRAL AREA */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-4xl px-4 text-center mt-[-40px] md:mt-0">
        
        {/* THE LIVING ORB */}
        <div 
          className="relative mb-12 md:mb-16 cursor-pointer group"
          onClick={handleUserFinishResponse} 
        >
          <motion.div
            animate={{
              scale: sessionState === "ai_thinking" ? [1, 1.05, 1] : micVolume,
              rotate: sessionState === "ai_thinking" ? 360 : 0,
            }}
            transition={{
              scale: sessionState === "ai_thinking" 
                ? { duration: 2, repeat: Infinity, ease: "easeInOut" } 
                : { type: "spring", stiffness: 300, damping: 20 },
              rotate: { duration: 10, repeat: Infinity, ease: "linear" }
            }}
            className={`
              h-40 w-40 md:h-64 md:w-64 rounded-full 
              bg-gradient-to-br from-white to-slate-200 dark:from-[#1E1E2E] dark:to-[#000000]
              border border-white/50 dark:border-[#2A2A35]/50 
              shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-2xl
              flex items-center justify-center relative z-10
              ${sessionState === "ai_thinking" ? "shadow-[0_0_50px_rgba(14,165,233,0.2)] dark:shadow-[0_0_50px_rgba(124,77,255,0.1)]" : ""}
            `}
          >
            <motion.div 
              animate={{ 
                opacity: sessionState === "ai_thinking" ? 0.8 : 0.4,
                background: sessionState === "user_listening" 
                  ? "radial-gradient(circle, rgba(14,165,233,0.2) 0%, rgba(0,0,0,0) 70%)" 
                  : "radial-gradient(circle, rgba(124,77,255,0.2) 0%, rgba(0,0,0,0) 70%)"
              }}
              className="absolute inset-0 rounded-full"
            />
          </motion.div>

          {/* User Hint */}
          {sessionState === "user_listening" && (
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-xs text-slate-400 dark:text-slate-500 font-mono opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Tap orb to finish speaking
            </div>
          )}
        </div>

        {/* AI PROMPT TEXT */}
        <div className="min-h-[100px] md:min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {sessionState === "ai_thinking" ? (
               <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3"
               >
                 <span className="text-xs md:text-sm font-medium text-slate-400 dark:text-slate-500 tracking-widest uppercase">Processing Response</span>
                 <div className="flex gap-1">
                   <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-600 rounded-full" />
                   <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-600 rounded-full" />
                   <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="h-1.5 w-1.5 bg-slate-400 dark:bg-slate-600 rounded-full" />
                 </div>
               </motion.div>
            ) : sessionState === "completed" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                 <h2 className="text-xl md:text-2xl font-medium text-slate-900 dark:text-white mb-2">Session Concluded</h2>
                 <p className="text-sm text-slate-500">Redirecting to analysis...</p>
              </motion.div>
            ) : (
              <motion.h2 
                key={CONVERSATION_FLOW[currentStep].text}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className={`
                  text-lg md:text-2xl font-medium leading-relaxed max-w-2xl px-2
                  ${sessionState === "user_listening" ? "text-slate-400 dark:text-slate-500 blur-[0.5px]" : "text-slate-900 dark:text-slate-200"}
                  transition-all duration-1000
                `}
              >
                "{CONVERSATION_FLOW[currentStep].text}"
              </motion.h2>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM CONTROLS */}
      <div className="relative z-10 flex items-center justify-center gap-4 md:gap-6">
        <button className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white dark:bg-[#1A1A24] border border-slate-200 dark:border-[#2A2A35] flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm">
          <MoreHorizontal className="h-4 w-4 md:h-5 md:w-5" />
        </button>

        <button 
          onClick={() => setIsMicMuted(!isMicMuted)}
          className={`
            h-14 w-14 md:h-16 md:w-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl
            ${isMicMuted 
              ? "bg-slate-100 dark:bg-[#1A1A24] text-red-500 border border-red-500/20" 
              : "bg-white dark:bg-white text-slate-900 dark:text-black hover:scale-105"
            }
          `}
        >
          {isMicMuted ? <MicOff className="h-5 w-5 md:h-6 md:w-6" /> : <Mic className="h-5 w-5 md:h-6 md:w-6" />}
        </button>

        <button 
          onClick={() => router.push("/dashboard")}
          className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-white dark:bg-[#1A1A24] border border-slate-200 dark:border-[#2A2A35] flex items-center justify-center text-red-400 hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all shadow-sm"
        >
          <PhoneOff className="h-4 w-4 md:h-5 md:w-5" />
        </button>
      </div>

    </div>
  );
}