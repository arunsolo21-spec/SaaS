"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  Sparkles, 
  Cpu, 
  ArrowRight
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";

export default function ResumePage() {
  const router = useRouter();
  const setResume = useUserStore((state) => state.setResume);
  
  const [status, setStatus] = useState<"idle" | "scanning" | "complete">("idle");
  const [scannedData, setScannedData] = useState<any>(null);

  // --- FAKE AI SCANNER LOGIC ---
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setStatus("scanning");

    // Simulate AI Processing (2.5 seconds)
    setTimeout(() => {
      setStatus("complete");
      setScannedData({
        fileName: file.name,
        skills: ["React", "TypeScript", "Node.js", "System Design"], 
        level: "Senior Engineering Candidate",
        match: "94%" 
      });

      // Save to Global Store
      setResume({
        fileName: file.name,
        uploadedAt: new Date().toISOString()
      });
    }, 2500);
  }, [setResume]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1 
  });

  return (
    // LAYOUT: Stacks on mobile (flex-col), Side-by-side on Desktop (lg:flex-row)
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-[80vh] gap-8 lg:gap-24 relative px-4 md:px-0">
      
      {/* --- LEFT SIDE: TEXT --- */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-center lg:text-left max-w-lg z-10 pt-8 lg:pt-0"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 dark:bg-[#1A1A24] border border-sky-200 dark:border-[#2A2A35] text-sky-600 dark:text-[#D8B4FE] text-xs font-bold uppercase tracking-wider mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 dark:bg-[#7C4DFF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500 dark:bg-[#7C4DFF]"></span>
          </span>
          Phase 1: Calibration
        </div>

        <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white leading-tight">
          Sync Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600 dark:from-[#D8B4FE] dark:to-[#7C4DFF]">
            Neural Profile
          </span>
        </h1>
        
        <p className="text-base md:text-lg text-slate-500 dark:text-[#A1A1B3] leading-relaxed">
          Upload your resume to initiate a deep skill extraction. 
          The system will auto-configure your technical interview based on your actual experience.
        </p>
      </motion.div>


      {/* --- RIGHT SIDE: THE HOLOGRAPHIC SCANNER --- */}
      <div className="relative w-full max-w-md">
        
        <AnimatePresence mode="wait">
          
          {/* STATE 1 & 2: DROP ZONE & SCANNING */}
          {status !== "complete" && (
            <motion.div
              key="scanner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
            >
              <div 
                {...getRootProps()}
                className={`
                  relative group cursor-pointer overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-500
                  ${isDragActive 
                    ? "border-sky-500 dark:border-[#7C4DFF] bg-sky-50 dark:bg-[#7C4DFF]/10 scale-[1.02]" 
                    : "border-slate-300 dark:border-[#2A2A35] bg-white/50 dark:bg-[#0A0A0E]/50 hover:border-sky-400 dark:hover:border-[#7C4DFF]/50"
                  }
                  /* Mobile Height: 320px | Desktop Height: 400px */
                  h-[320px] md:h-[400px] flex flex-col items-center justify-center p-8 backdrop-blur-xl shadow-2xl shadow-sky-100/50 dark:shadow-none
                `}
              >
                <input {...getInputProps()} />

                {/* ANIMATION: Scanning Beam */}
                {status === "scanning" && (
                  <motion.div 
                    initial={{ top: 0 }}
                    animate={{ top: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500 dark:via-[#7C4DFF] to-transparent shadow-[0_0_20px_rgba(14,165,233,0.5)] dark:shadow-[0_0_20px_rgba(124,77,255,0.5)] z-20"
                  />
                )}

                {/* Content */}
                <div className="relative z-10 text-center">
                  <div className={`
                    h-20 w-20 mx-auto rounded-2xl flex items-center justify-center mb-6 md:mb-8 transition-all duration-500
                    ${status === "scanning" 
                      ? "bg-sky-100 dark:bg-[#7C4DFF]/20 text-sky-600 dark:text-[#D8B4FE] animate-pulse" 
                      : "bg-slate-100 dark:bg-[#1A1A24] text-slate-400 dark:text-[#6F6F85] group-hover:scale-110 group-hover:text-sky-500 dark:group-hover:text-[#D8B4FE]"
                    }
                  `}>
                    {status === "scanning" ? <Loader2 className="h-10 w-10 animate-spin" /> : <UploadCloud className="h-10 w-10" />}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {status === "scanning" ? "Analyzing Pattern..." : "Upload Resume"}
                  </h3>
                  
                  <p className="text-sm text-slate-500 dark:text-[#6F6F85] max-w-[200px] mx-auto">
                    {status === "scanning" 
                      ? "Extracting skills, role history, and technical keywords." 
                      : (
                        <>
                          <span className="md:hidden">Tap to select PDF file.</span>
                          <span className="hidden md:inline">Drag & drop or click to upload.</span>
                          <br />Max 5MB.
                        </>
                      )
                    }
                  </p>
                </div>
              </div>
            </motion.div>
          )}


          {/* STATE 3: SUMMARY CARD (THE RESULT) */}
          {status === "complete" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-3xl bg-white dark:bg-[#0A0A0E] border border-sky-100 dark:border-[#2A2A35] p-6 md:p-8 shadow-2xl shadow-sky-200/50 dark:shadow-[0_0_50px_rgba(124,77,255,0.1)] overflow-hidden w-full"
            >
              {/* Decorative Header Glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 to-blue-600 dark:from-[#D8B4FE] dark:to-[#7C4DFF]" />
              
              <div className="flex items-start justify-between mb-6 md:mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Analysis Complete</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white truncate max-w-[200px] md:max-w-none">
                    {scannedData.fileName}
                  </h3>
                </div>
                <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-sky-50 dark:bg-[#1A1A24] flex items-center justify-center border border-sky-100 dark:border-[#2A2A35] shrink-0">
                  <FileText className="h-5 w-5 md:h-6 md:w-6 text-sky-600 dark:text-[#D8B4FE]" />
                </div>
              </div>

              {/* Extracted Stats Grid */}
              <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111118] border border-slate-100 dark:border-[#1A1A20]">
                   <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-[#6F6F85]">
                      <Cpu className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase">Role Detect</span>
                   </div>
                   <div className="text-xs md:text-sm font-bold text-slate-900 dark:text-[#E6E6EB] line-clamp-1">
                     {scannedData.level}
                   </div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#111118] border border-slate-100 dark:border-[#1A1A20]">
                   <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-[#6F6F85]">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase">Match Index</span>
                   </div>
                   <div className="text-sm font-bold text-sky-600 dark:text-[#D8B4FE]">
                     {scannedData.match}
                   </div>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="mb-8">
                <p className="text-xs font-bold uppercase text-slate-400 dark:text-[#6F6F85] mb-3">Key Signals Extracted</p>
                <div className="flex flex-wrap gap-2">
                  {scannedData.skills.map((skill: string) => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-[#1A1A24] border border-sky-100 dark:border-[#2A2A35] text-xs font-medium text-sky-700 dark:text-[#D8B4FE]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => router.push("/role-selection")}
                className="w-full py-4 rounded-xl bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:scale-[1.02] transition-all"
              >
                <span>Confirm & Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}