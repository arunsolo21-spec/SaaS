"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Settings2, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Play,
  SkipForward,
  Cpu,
  BarChart3
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";

// --- MOCK QUESTION DATABASE (The "AI") ---
const MOCK_QUESTIONS = [
  {
    id: 1,
    text: "In React 18, what is the primary purpose of Automatic Batching?",
    options: [
      { id: "a", text: "To group multiple state updates into a single re-render for performance." },
      { id: "b", text: "To allow components to render asynchronously by default." },
      { id: "c", text: "To automatically memoize all functional components." },
      { id: "d", text: "To prevent side effects in useEffect from running twice." }
    ],
    correct: "a",
    topic: "React Internals"
  },
  {
    id: 2,
    text: "Which HTTP status code specifically indicates that the client must authenticate itself to get the requested response?",
    options: [
      { id: "a", text: "403 Forbidden" },
      { id: "b", text: "401 Unauthorized" },
      { id: "c", text: "400 Bad Request" },
      { id: "d", text: "405 Method Not Allowed" }
    ],
    correct: "b",
    topic: "API Standards"
  },
  {
    id: 3,
    text: "What is the Big O time complexity of accessing an element in a Hash Map by its key on average?",
    options: [
      { id: "a", text: "O(n)" },
      { id: "b", text: "O(log n)" },
      { id: "c", text: "O(1)" },
      { id: "d", text: "O(n log n)" }
    ],
    correct: "c",
    topic: "Algorithms"
  }
];

export default function AuditPage() {
  const router = useRouter();
  const updateScore = useUserStore((state) => state.updateScore);

  // --- STATE MACHINE ---
  const [phase, setPhase] = useState<"calibration" | "diagnostic" | "summary">("calibration");
  
  // Calibration State
  const [questionCount, setQuestionCount] = useState(5);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [focusArea, setFocusArea] = useState("Balanced");

  // Diagnostic State
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isRevealing, setIsRevealing] = useState(false); // The "Feedback" moment
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(questionCount * 90); // 90s per question

  // --- ACTIONS ---

  const handleStart = () => {
    setPhase("diagnostic");
  };

  const handleOptionSelect = (id: string) => {
    if (isRevealing) return;
    setSelectedOption(id);
  };

  const handleNext = () => {
    if (!selectedOption) return;

    // 1. Reveal Phase (Subtle Validation)
    setIsRevealing(true);
    const isCorrect = selectedOption === MOCK_QUESTIONS[currentQIndex].correct;
    
    if (isCorrect) setScore(s => s + 1);

    // 2. Auto-advance after 1.5s
    setTimeout(() => {
      setIsRevealing(false);
      setSelectedOption(null);

      if (currentQIndex < MOCK_QUESTIONS.length - 1) {
        setCurrentQIndex(prev => prev + 1);
      } else {
        // End of Test
        updateScore("mcq", Math.round((score / MOCK_QUESTIONS.length) * 100));
        setPhase("summary");
      }
    }, 1500);
  };

  // Timer Logic
  useEffect(() => {
    if (phase === "diagnostic" && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [phase, timeLeft]);

  // Format Time
  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] w-full max-w-4xl mx-auto relative z-10 px-4">
      
      <AnimatePresence mode="wait">
        
        {/* =========================================================
            PHASE 1: CALIBRATION (The Setup)
           ========================================================= */}
        {phase === "calibration" && (
          <motion.div
            key="calibration"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="w-full max-w-xl"
          >
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#1A1A24] border border-slate-200 dark:border-[#2A2A35] text-slate-600 dark:text-[#A1A1B3] text-xs font-bold uppercase tracking-wider mb-4">
                <Settings2 className="h-3 w-3" />
                Step 03: Configuration
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                Calibrate Difficulty
              </h1>
              <p className="text-slate-500 dark:text-[#6F6F85]">
                Configure the audit depth. The AI adapts complexity in real-time.
              </p>
            </div>

            {/* Control Panel */}
            <div className="bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] rounded-3xl p-8 shadow-2xl shadow-slate-200/50 dark:shadow-none mb-6">
              
              {/* Question Count Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-bold text-slate-700 dark:text-[#E6E6EB]">Session Depth</label>
                  <span className="text-xs font-mono text-sky-600 dark:text-[#D8B4FE]">~{questionCount * 1.5} Mins</span>
                </div>
                <div className="flex gap-2 p-1 bg-slate-100 dark:bg-[#111118] rounded-xl">
                  {[3, 5, 10, 15].map((num) => (
                    <button
                      key={num}
                      onClick={() => setQuestionCount(num)}
                      className={`
                        flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200
                        ${questionCount === num 
                          ? "bg-white dark:bg-[#1A1A24] text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-[#2A2A35]" 
                          : "text-slate-400 dark:text-[#6F6F85] hover:text-slate-600 dark:hover:text-[#A1A1B3]"
                        }
                      `}
                    >
                      {num} Qs
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Toggle */}
              <div className="border-t border-slate-100 dark:border-[#1A1A20] pt-6">
                <button 
                  onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-[#6F6F85] hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <ChevronRight className={`h-3 w-3 transition-transform ${isAdvancedOpen ? "rotate-90" : ""}`} />
                  Advanced Parameters (Optional)
                </button>
                
                <AnimatePresence>
                  {isAdvancedOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden pt-4"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        {["System Design", "Algorithms", "Concurrency", "Balanced"].map((f) => (
                          <button
                            key={f}
                            onClick={() => setFocusArea(f)}
                            className={`
                              px-4 py-3 rounded-xl border text-left text-sm transition-all
                              ${focusArea === f
                                ? "border-sky-500 dark:border-[#7C4DFF] bg-sky-50 dark:bg-[#7C4DFF]/10 text-sky-700 dark:text-[#D8B4FE]"
                                : "border-slate-200 dark:border-[#2A2A35] bg-slate-50 dark:bg-[#0F0F16] text-slate-500 dark:text-[#A1A1B3]"
                              }
                            `}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* CTA */}
            <button 
              onClick={handleStart}
              className="w-full py-4 rounded-2xl bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
            >
              <span>Initialize Diagnostic</span>
              <Play className="h-4 w-4 fill-current" />
            </button>
            <p className="text-center text-[10px] text-slate-400 dark:text-[#555] mt-4">
              Adaptive Difficulty Active • No penalty for skipped questions
            </p>

          </motion.div>
        )}


        {/* =========================================================
            PHASE 2: DIAGNOSTIC (The Test)
           ========================================================= */}
        {phase === "diagnostic" && (
          <motion.div
            key="diagnostic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-2xl"
          >
            {/* Top Bar: Progress & Timer */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex-1 mr-8">
                <div className="flex justify-between text-xs font-bold text-slate-400 dark:text-[#6F6F85] mb-2 uppercase tracking-wide">
                  <span>Progress</span>
                  <span>{currentQIndex + 1} / {MOCK_QUESTIONS.length}</span>
                </div>
                {/* Gradient Progress Bar */}
                <div className="h-1.5 w-full bg-slate-100 dark:bg-[#1A1A24] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQIndex + 1) / MOCK_QUESTIONS.length) * 100}%` }}
                    transition={{ duration: 0.5, ease: "circOut" }}
                    className="h-full bg-gradient-to-r from-sky-400 to-blue-600 dark:from-[#D8B4FE] dark:to-[#7C4DFF]"
                  />
                </div>
              </div>

              {/* Breathing Timer */}
              <div className={`
                px-4 py-2 rounded-lg border flex items-center gap-2 font-mono text-sm font-bold transition-colors duration-500
                ${timeLeft < 30 
                  ? "border-red-500/30 bg-red-50 dark:bg-red-900/10 text-red-500 animate-pulse" 
                  : "border-slate-200 dark:border-[#2A2A35] bg-white dark:bg-[#0A0A0E] text-slate-600 dark:text-[#A1A1B3]"
                }
              `}>
                <Clock className="h-4 w-4" />
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20] rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/40 dark:shadow-none"
              >
                {/* Subtle Glow Overlay */}
                <div className="absolute inset-0 rounded-[2rem] bg-sky-500/5 dark:bg-[#7C4DFF]/5 pointer-events-none" />

                {/* Topic Tag */}
                <span className="inline-block px-3 py-1 rounded-md bg-slate-100 dark:bg-[#161622] text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-[#6F6F85] mb-6">
                  {MOCK_QUESTIONS[currentQIndex].topic}
                </span>

                {/* Question Text */}
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white leading-relaxed mb-10">
                  {MOCK_QUESTIONS[currentQIndex].text}
                </h2>

                {/* Options Grid */}
                <div className="space-y-3">
                  {MOCK_QUESTIONS[currentQIndex].options.map((opt, i) => {
                    const isSelected = selectedOption === opt.id;
                    const isCorrect = opt.id === MOCK_QUESTIONS[currentQIndex].correct;
                    
                    // Style State Logic
                    let borderClass = "border-slate-200 dark:border-[#2A2A35]";
                    let bgClass = "bg-transparent";
                    let textClass = "text-slate-600 dark:text-[#A1A1B3]";

                    if (isSelected) {
                      borderClass = "border-sky-500 dark:border-[#7C4DFF]";
                      bgClass = "bg-sky-50 dark:bg-[#7C4DFF]/10";
                      textClass = "text-sky-700 dark:text-white";
                    }

                    // Reveal Phase Logic
                    if (isRevealing) {
                      if (isCorrect) {
                        borderClass = "border-emerald-500";
                        textClass = "text-emerald-600 dark:text-emerald-400";
                        bgClass = "bg-emerald-50 dark:bg-emerald-900/10";
                      } else if (isSelected && !isCorrect) {
                        borderClass = "border-slate-200 dark:border-[#2A2A35]";
                        textClass = "text-slate-400 dark:text-[#555]"; // Fade out wrong
                      }
                    }

                    return (
                      <motion.button
                        key={opt.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => handleOptionSelect(opt.id)}
                        disabled={isRevealing}
                        className={`
                          w-full p-5 rounded-xl border text-left flex items-start gap-4 transition-all duration-200 group
                          ${borderClass} ${bgClass} ${textClass}
                          ${!isRevealing && !isSelected && "hover:border-sky-300 dark:hover:border-[#7C4DFF]/50 hover:bg-slate-50 dark:hover:bg-[#111118]"}
                        `}
                      >
                        {/* Radio Circle */}
                        <div className={`
                          mt-0.5 h-5 w-5 rounded-full border flex items-center justify-center transition-all
                          ${isSelected ? "border-current" : "border-slate-300 dark:border-[#2A2A35]"}
                        `}>
                          {isSelected && <div className="h-2.5 w-2.5 rounded-full bg-current" />}
                        </div>
                        
                        <span className="text-sm md:text-base font-medium">{opt.text}</span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100 dark:border-[#1A1A20]">
                  <button className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 dark:text-[#555] dark:hover:text-[#888] transition-colors">
                    Skip Question
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={!selectedOption || isRevealing}
                    className={`
                      px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all
                      ${!selectedOption 
                        ? "bg-slate-100 dark:bg-[#161622] text-slate-400 dark:text-[#555] cursor-not-allowed" 
                        : "bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black hover:translate-y-[-2px] hover:shadow-lg"
                      }
                    `}
                  >
                    {isRevealing ? "Verifying..." : "Confirm & Next"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}


        {/* =========================================================
            PHASE 3: SUMMARY (Completion)
           ========================================================= */}
        {phase === "summary" && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg text-center"
          >
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 dark:bg-emerald-900/20 mb-8">
              <CheckCircle2 className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            </div>

            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Diagnostic Complete
            </h1>
            <p className="text-slate-500 dark:text-[#A1A1B3] mb-10">
              The AI has calibrated your technical profile based on these responses.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20]">
                <div className="text-xs font-bold uppercase text-slate-400 dark:text-[#6F6F85] mb-2">Accuracy Score</div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white">
                  {Math.round((score / MOCK_QUESTIONS.length) * 100)}%
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0A0A0E] border border-slate-200 dark:border-[#1A1A20]">
                <div className="text-xs font-bold uppercase text-slate-400 dark:text-[#6F6F85] mb-2">Complexity Rating</div>
                <div className="text-3xl font-bold text-sky-600 dark:text-[#D8B4FE]">
                  Senior
                </div>
              </div>
            </div>

            <button
              onClick={() => router.push("/interview/start")}
              className="w-full py-4 rounded-xl bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <span>Enter Neural Stage</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}