import { create } from "zustand";
import { persist } from "zustand/middleware";

export type FlowStage = "calibration" | "role_selection" | "audit" | "ready" | "interview" | "analysis";

interface AdaptiveFlowState {
  currentStage: FlowStage;
  
  // Calibration Data
  hasResume: boolean;
  targetRole: string | null;
  
  // Audit Metrics
  auditScore: number | null;
  auditLevel: number; // 1-10
  
  // Methods
  setStage: (stage: FlowStage) => void;
  completeResumeUpload: () => void;
  selectRole: (role: string) => void;
  completeAudit: (score: number) => void;
  resetFlow: () => void;
}

export const useAdaptiveFlow = create<AdaptiveFlowState>()(
  persist(
    (set) => ({
      currentStage: "calibration",
      hasResume: false,
      targetRole: null,
      auditScore: null,
      auditLevel: 1,

      setStage: (stage) => set({ currentStage: stage }),

      completeResumeUpload: () => set({ 
        hasResume: true, 
        currentStage: "role_selection" 
      }),

      selectRole: (role) => set({ 
        targetRole: role, 
        currentStage: "audit" 
      }),

      completeAudit: (score) => {
        // Algorithm to map 0-100 score to 1-10 difficulty level
        const calibratedLevel = Math.max(1, Math.min(10, Math.ceil(score / 10)));
        
        set({ 
          auditScore: score, 
          auditLevel: calibratedLevel,
          currentStage: "ready"
        });
      },

      resetFlow: () => set({
        currentStage: "calibration",
        hasResume: false,
        targetRole: null,
        auditScore: null,
        auditLevel: 1
      }),
    }),
    {
      name: "neural-flow-storage", // Saves progress to localStorage
    }
  )
);