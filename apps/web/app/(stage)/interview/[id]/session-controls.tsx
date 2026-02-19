"use client";

import { motion } from "framer-motion";
import { Mic, MicOff, PhoneOff, Settings2, MoreHorizontal } from "lucide-react";

interface SessionControlsProps {
  isListening: boolean;
  onToggleMic: () => void;
  onEndSession: () => void;
}

export default function SessionControls({
  isListening,
  onToggleMic,
  onEndSession,
}: SessionControlsProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-50">
      {/* Secondary Actions */}
      <button className="p-4 rounded-full bg-[#111118] border border-[#2A2A35] text-[#6F6F85] hover:text-[#E6E6EB] hover:border-[#3B82F6] transition-all">
        <Settings2 className="h-5 w-5" />
      </button>

      {/* Main Mic Control */}
      <div className="relative group">
        {/* Active Pulse Ring */}
        {isListening && (
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-[#7C4DFF]/30 rounded-full blur-xl"
          />
        )}

        <button
          onClick={onToggleMic}
          className={`
            relative h-20 w-20 rounded-full flex items-center justify-center border-2 transition-all duration-300
            ${
              isListening
                ? "bg-[#7C4DFF] border-[#7C4DFF] shadow-[0_0_40px_rgba(124,77,255,0.4)]"
                : "bg-[#161622] border-[#2A2A35] hover:border-[#E6E6EB]"
            }
          `}
        >
          {isListening ? (
            <Mic className="h-8 w-8 text-white" />
          ) : (
            <MicOff className="h-8 w-8 text-[#6F6F85]" />
          )}
        </button>
      </div>

      {/* End Session */}
      <button
        onClick={onEndSession}
        className="p-4 rounded-full bg-[#111118] border border-[#2A2A35] text-[#FF4444] hover:bg-[#FF4444]/10 hover:border-[#FF4444] transition-all"
      >
        <PhoneOff className="h-5 w-5" />
      </button>

      <button className="p-4 rounded-full bg-[#111118] border border-[#2A2A35] text-[#6F6F85] hover:text-[#E6E6EB] hover:border-[#3B82F6] transition-all">
        <MoreHorizontal className="h-5 w-5" />
      </button>
    </div>
  );
}