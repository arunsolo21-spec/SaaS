"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type Message = {
  id: string;
  sender: "user" | "ai";
  text: string;
  isStreaming?: boolean;
};

interface KineticOverlayProps {
  messages: Message[];
  isAiSpeaking: boolean;
}

export default function KineticOverlay({ messages, isAiSpeaking }: KineticOverlayProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="relative w-full h-full max-w-6xl mx-auto flex flex-col justify-center items-center">
      
      {/* Central AI Orb (The "Eye") */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          animate={{
            scale: isAiSpeaking ? [1, 1.2, 0.9, 1.1, 1] : 1,
            opacity: isAiSpeaking ? 0.8 : 0.3,
          }}
          transition={{
            duration: 0.5,
            repeat: isAiSpeaking ? Infinity : 0,
            repeatType: "reverse",
          }}
          className="w-[600px] h-[600px] bg-gradient-to-r from-[#3B82F6]/20 to-[#7C4DFF]/20 rounded-full blur-[120px]"
        />
        {/* Core Nucleus */}
        <motion.div
           animate={{
             scale: isAiSpeaking ? [1, 1.1, 1] : 1,
             boxShadow: isAiSpeaking 
               ? "0 0 60px rgba(124,77,255,0.6)" 
               : "0 0 20px rgba(124,77,255,0.1)",
           }}
           className="w-32 h-32 bg-[#000000] border border-[#7C4DFF]/50 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-[#3B82F6] to-[#7C4DFF] rounded-full opacity-20 animate-pulse" />
        </motion.div>
      </div>

      {/* Transcript Layer */}
      <div 
        ref={scrollRef}
        className="w-full h-[60vh] overflow-y-auto px-4 md:px-20 scrollbar-hide relative z-10 flex flex-col gap-8 mask-image-gradient"
        style={{ maskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%)" }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className={`flex w-full ${msg.sender === "user" ? "justify-start" : "justify-end"}`}
            >
              <div className={`max-w-2xl ${msg.sender === "user" ? "text-left" : "text-right"}`}>
                <div className={`text-xs font-mono mb-2 uppercase tracking-widest ${msg.sender === "user" ? "text-[#3B82F6]" : "text-[#7C4DFF]"}`}>
                  {msg.sender === "user" ? "Candidate Audio Input" : "Neural Response"}
                </div>
                
                <h3 className={`
                  text-2xl md:text-4xl font-medium leading-tight
                  ${msg.sender === "user" ? "text-[#E6E6EB]" : "text-transparent bg-clip-text bg-gradient-to-r from-[#E6E6EB] to-[#A1A1B3]"}
                  ${msg.isStreaming ? "animate-pulse" : ""}
                `}>
                  {msg.text}
                  {msg.isStreaming && <span className="inline-block w-3 h-8 ml-2 bg-[#7C4DFF] animate-blink align-middle" />}
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}