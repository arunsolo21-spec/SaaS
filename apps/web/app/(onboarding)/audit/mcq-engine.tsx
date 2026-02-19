"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, ArrowRight, Code, AlertCircle } from "lucide-react";

export type Question = {
  id: string;
  text: string;
  snippet?: string; // Optional code block
  choices: { id: string; text: string }[];
};

interface McqEngineProps {
  questions: Question[];
  onComplete: (score: number) => void;
}

export default function McqEngine({ questions, onComplete }: McqEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(60 * 15); // 15 minutes total
  const [selection, setSelection] = useState<string | null>(null);

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleNext = () => {
    if (!selection) return;

    // Save answer
    setAnswers((prev) => ({ ...prev, [questions[currentIndex].id]: selection }));
    setSelection(null);

    // Navigate
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Complete - Calculate mock score (normally backend)
      onComplete(Math.floor(Math.random() * 10) + 1); // Mock 1-10
    }
  };

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* HUD Bar */}
      <div className="flex items-center justify-between mb-8 text-[#A1A1B3] text-sm font-mono">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#111118] border border-[#2A2A35]">
          <Timer className="h-4 w-4 text-[#7C4DFF]" />
          <span className={timeLeft < 60 ? "text-[#FF4444]" : "text-[#E6E6EB]"}>
            {formatTime(timeLeft)}
          </span>
        </div>
        <div>
          Question {currentIndex + 1} <span className="text-[#6F6F85]">/ {questions.length}</span>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full h-1 bg-[#2A2A35] rounded-full mb-8 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#3B82F6] to-[#7C4DFF]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut", duration: 0.5 }}
        />
      </div>

      {/* Question Card */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="glass-panel rounded-2xl p-8 mb-8"
      >
        <h2 className="text-xl md:text-2xl font-medium text-[#E6E6EB] mb-6 leading-relaxed">
          {currentQ.text}
        </h2>

        {currentQ.snippet && (
          <div className="mb-8 rounded-lg overflow-hidden border border-[#2A2A35] bg-[#000000]/50">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#161622] border-b border-[#2A2A35]">
              <Code className="h-4 w-4 text-[#6F6F85]" />
              <span className="text-xs text-[#6F6F85] font-mono">Python 3.12</span>
            </div>
            <pre className="p-4 overflow-x-auto text-sm font-mono text-[#A1A1B3]">
              <code>{currentQ.snippet}</code>
            </pre>
          </div>
        )}

        {/* Choices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQ.choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => setSelection(choice.id)}
              className={`
                relative p-4 rounded-xl text-left border transition-all duration-200
                ${selection === choice.id
                  ? "bg-[#7C4DFF]/10 border-[#7C4DFF] text-white"
                  : "bg-[#161622] border-[#2A2A35] text-[#A1A1B3] hover:border-[#3B82F6]/50 hover:bg-[#1A1A24]"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`
                  w-5 h-5 rounded-full border flex items-center justify-center shrink-0
                  ${selection === choice.id ? "border-[#7C4DFF] bg-[#7C4DFF]" : "border-[#6F6F85]"}
                `}>
                  {selection === choice.id && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
                <span className="text-sm">{choice.text}</span>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Footer Controls */}
      <div className="flex justify-between items-center">
        <button className="text-[#6F6F85] hover:text-[#E6E6EB] text-sm px-4 py-2 transition-colors">
          Skip Question
        </button>
        
        <button
          onClick={handleNext}
          disabled={!selection}
          className={`
            group flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all
            ${selection 
              ? "bg-[#E6E6EB] hover:bg-white text-black scale-100 opacity-100" 
              : "bg-[#2A2A35] text-[#6F6F85] scale-95 opacity-50 cursor-not-allowed"
            }
          `}
        >
          <span>{currentIndex === questions.length - 1 ? "Submit Audit" : "Next Question"}</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}