"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ChevronRight, 
  Target, 
  Code2, 
  Database, 
  Cloud, 
  Shield, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";

// --- MOCK DATABASE OF ROLES ---
const ROLE_DB = [
  { id: "fe", label: "Frontend Engineer", icon: Code2, focus: ["React", "CSS Architecture", "Performance", "State Management"] },
  { id: "be", label: "Backend Engineer", icon: Database, focus: ["System Design", "API Scaling", "Databases", "Concurrency"] },
  { id: "fs", label: "Full Stack Developer", icon: Code2, focus: ["End-to-End Delivery", "Database Design", "Frontend Frameworks"] },
  { id: "devops", label: "DevOps Engineer", icon: Cloud, focus: ["CI/CD Pipelines", "Docker/Kubernetes", "Infrastructure as Code"] },
  { id: "sec", label: "Security Analyst", icon: Shield, focus: ["Vulnerability Assessment", "Network Security", "Compliance"] },
  { id: "ml", label: "Machine Learning Engineer", icon: Sparkles, focus: ["Model Training", "Python", "Data Pipelines", "Algorithms"] },
];

export default function RoleSelectionPage() {
  const router = useRouter();
  const setTargetRole = useUserStore((state) => state.setTargetRole);
  
  const [query, setQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState<any>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Filter Logic
  const filteredRoles = query === "" 
    ? [] 
    : ROLE_DB.filter(r => r.label.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (role: any) => {
    setSelectedRole(role);
    setQuery(""); // Clear search to show the selection card
    setIsFocused(false);
  };

  const handleConfirm = () => {
    if (selectedRole) {
      setTargetRole(selectedRole.label);
      router.push("/audit"); // Move to Next Step
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-2xl mx-auto relative z-10">
      
      {/* --- HEADER --- */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-[#1A1A24] border border-indigo-100 dark:border-[#2A2A35] text-indigo-600 dark:text-[#D8B4FE] text-xs font-bold uppercase tracking-wider mb-6">
          <Target className="h-3 w-3" />
          Phase 2: Calibration
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
          Define Your Target
        </h1>
        <p className="text-lg text-slate-500 dark:text-[#A1A1B3]">
          Search for the specific role you want to be audited on.
        </p>
      </div>

      {/* --- SEARCH INTERFACE --- */}
      <div className="w-full relative">
        
        {/* Search Bar */}
        <div className={`
          relative flex items-center w-full h-16 rounded-2xl bg-white dark:bg-[#0A0A0E] border transition-all duration-300 shadow-xl
          ${isFocused 
            ? "border-indigo-500 dark:border-[#7C4DFF] ring-4 ring-indigo-500/10 dark:ring-[#7C4DFF]/10 scale-[1.02]" 
            : "border-slate-200 dark:border-[#1A1A20] shadow-indigo-100/50 dark:shadow-none"
          }
        `}>
          <Search className="absolute left-5 h-6 w-6 text-slate-400 dark:text-[#6F6F85]" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Type role... (e.g. Backend, DevOps)"
            className="w-full h-full bg-transparent pl-14 pr-4 text-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        {/* --- SUGGESTIONS DROPDOWN --- */}
        <AnimatePresence>
          {isFocused && query.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-4 bg-white dark:bg-[#0A0A0E] border border-slate-100 dark:border-[#1A1A20] rounded-2xl shadow-2xl overflow-hidden z-50"
            >
              {filteredRoles.length > 0 ? (
                filteredRoles.map((role) => (
                  <button 
                    key={role.id}
                    onClick={() => handleSelect(role)}
                    className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-[#111118] transition-colors text-left border-b border-slate-100 dark:border-[#1A1A20] last:border-0"
                  >
                    <div className="h-10 w-10 rounded-lg bg-indigo-50 dark:bg-[#1A1A24] flex items-center justify-center text-indigo-600 dark:text-[#D8B4FE]">
                      <role.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-[#E6E6EB]">{role.label}</div>
                      <div className="text-xs text-slate-400 dark:text-[#6F6F85]">Click to select</div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-slate-400 dark:text-[#6F6F85]">
                  No matching roles found in database.
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* --- SELECTION CARD (Only appears after selection) --- */}
      <AnimatePresence>
        {selectedRole && !isFocused && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full mt-12"
          >
            <div className="relative rounded-3xl bg-white dark:bg-[#0A0A0E] border border-indigo-100 dark:border-[#2A2A35] p-8 shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-600" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-indigo-50 dark:bg-[#1A1A24] flex items-center justify-center border border-indigo-100 dark:border-[#2A2A35]">
                    <selectedRole.icon className="h-8 w-8 text-indigo-600 dark:text-[#D8B4FE]" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedRole.label}</h3>
                    <p className="text-slate-500 dark:text-[#6F6F85]">Target Locked</p>
                  </div>
                </div>
                <div className="px-4 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-sm font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Ready to Audit
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-[#6F6F85] mb-4">Evaluation Scope</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.focus.map((item: string) => (
                    <span key={item} className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#161622] text-slate-600 dark:text-[#A1A1B3] text-sm font-medium border border-slate-200 dark:border-[#2A2A35]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleConfirm}
                className="w-full py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
              >
                <span>Initialize Technical Grid</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}