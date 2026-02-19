"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Mail, 
  Lock, 
  User,
  ShieldCheck,
  Loader2,
  ArrowLeft
} from "lucide-react";

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // DEV BYPASS: Fake delay then redirect
    setTimeout(() => {
      setIsLoading(false);
      router.push("/resume");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#000000] text-slate-900 dark:text-white font-sans selection:bg-sky-500/30 dark:selection:bg-[#7C4DFF]/40 relative overflow-hidden flex items-center justify-center">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_center,_var(--tw-gradient-stops))] from-sky-100/40 via-white to-white dark:from-[#1a0b2e] dark:via-[#000000] dark:to-[#000000] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-400/20 via-sky-200/5 to-transparent dark:from-[#7C4DFF]/15 dark:via-[#7C4DFF]/5 dark:to-transparent blur-[120px] pointer-events-none z-0" />
      <div className="fixed inset-0 bg-[url('/assets/noise.png')] opacity-[0.03] dark:opacity-[0.04] mix-blend-overlay pointer-events-none z-0" />

      {/* --- CONTENT CARD --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md p-8"
      >
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 dark:text-[#6F6F85] hover:text-slate-900 dark:hover:text-[#E6E6EB] mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Home</span>
        </Link>

        {/* Card Surface */}
        <div className="rounded-3xl bg-white/80 dark:bg-[#0A0A0E]/80 backdrop-blur-xl border border-slate-200 dark:border-[#161622] p-8 md:p-10 shadow-2xl shadow-sky-100/50 dark:shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-sky-50 dark:bg-[#111118] border border-sky-100 dark:border-[#2A2A35] mb-6">
               <ShieldCheck className="h-5 w-5 text-sky-500 dark:text-[#7C4DFF]" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight mb-2 text-slate-900 dark:text-[#E6E6EB]">Calibrate Identity</h1>
            <p className="text-slate-500 dark:text-[#A1A1B3] text-sm">Create a secure profile to begin evaluation.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#6F6F85] ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 dark:text-[#6F6F85] group-focus-within:text-sky-500 dark:group-focus-within:text-[#7C4DFF] transition-colors" />
                <input 
                  type="text" 
                  className="w-full bg-slate-50 dark:bg-[#050505] border border-slate-200 dark:border-[#1A1A20] rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-[#E6E6EB] placeholder:text-slate-400 focus:outline-none focus:border-sky-500/50 dark:focus:border-[#7C4DFF]/50 focus:ring-1 focus:ring-sky-500/50 dark:focus:ring-[#7C4DFF]/50 transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#6F6F85] ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 dark:text-[#6F6F85] group-focus-within:text-sky-500 dark:group-focus-within:text-[#7C4DFF] transition-colors" />
                <input 
                  type="email" 
                  className="w-full bg-slate-50 dark:bg-[#050505] border border-slate-200 dark:border-[#1A1A20] rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-[#E6E6EB] placeholder:text-slate-400 focus:outline-none focus:border-sky-500/50 dark:focus:border-[#7C4DFF]/50 focus:ring-1 focus:ring-sky-500/50 dark:focus:ring-[#7C4DFF]/50 transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#6F6F85] ml-1">Passkey</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 dark:text-[#6F6F85] group-focus-within:text-sky-500 dark:group-focus-within:text-[#7C4DFF] transition-colors" />
                <input 
                  type="password" 
                  className="w-full bg-slate-50 dark:bg-[#050505] border border-slate-200 dark:border-[#1A1A20] rounded-xl py-3 pl-12 pr-4 text-slate-900 dark:text-[#E6E6EB] placeholder:text-slate-400 focus:outline-none focus:border-sky-500/50 dark:focus:border-[#7C4DFF]/50 focus:ring-1 focus:ring-sky-500/50 dark:focus:ring-[#7C4DFF]/50 transition-all"
                  placeholder="Create a password"
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full group relative overflow-hidden rounded-xl bg-slate-900 dark:bg-[#E6E6EB] text-white dark:text-black font-bold py-4 transition-all hover:shadow-lg hover:shadow-sky-500/20 dark:hover:shadow-[#7C4DFF]/20 active:scale-[0.98]"
            >
              <div className="relative flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>Create Profile</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </div>
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 dark:text-[#6F6F85]">
              Already have an ID?{" "}
              <Link href="/login" className="text-sky-600 dark:text-[#7C4DFF] font-medium hover:underline underline-offset-4 decoration-2 decoration-sky-500/30 dark:decoration-[#7C4DFF]/30">
                Log In
              </Link>
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
}