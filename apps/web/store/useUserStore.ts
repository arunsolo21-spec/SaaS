import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// --- Types ---

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  targetRole?: string; // e.g. "Frontend Engineer"
}

export interface ResumeData {
  fileName: string;
  fileUrl?: string;
  extractedSkills: string[]; // e.g. ["React", "TypeScript", "Node.js"]
  uploadedAt: string;
}

export interface AssessmentScores {
  mcq: number | null;   // null = not taken
  voice: number | null; // null = not taken
  code: number | null;  // Future expansion
}

interface UserState {
  // --- State Data ---
  isAuthenticated: boolean;
  profile: UserProfile | null;
  resume: ResumeData | null;
  scores: AssessmentScores;
  
  // --- Computed Helpers (Getters) ---
  // These help components know what to unlock without complex logic
  currentLevel: () => number; // 0=New, 1=Resume, 2=Role, 3=MCQ, 4=Voice

  // --- Actions ---
  login: (user: UserProfile) => void;
  logout: () => void;
  
  // Progression Actions
  setResume: (data: ResumeData) => void;
  setTargetRole: (role: string) => void;
  updateScore: (type: keyof AssessmentScores, score: number) => void;
}

// --- Store Implementation ---

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // 1. Initial State
      isAuthenticated: false,
      profile: null,
      resume: null,
      scores: {
        mcq: null,
        voice: null,
        code: null,
      },

      // 2. Computed Level Logic
      // Returns a number 0-4 representing the user's progress stage
      currentLevel: () => {
        const state = get();
        if (!state.resume) return 0; // Stage 0: Needs Resume
        if (!state.profile?.targetRole) return 1; // Stage 1: Needs Role
        if (state.scores.mcq === null) return 2; // Stage 2: Needs MCQ
        return 3; // Stage 3: Ready for Voice Interview
      },

      // 3. Actions
      login: (user) => 
        set({ isAuthenticated: true, profile: user }),

      logout: () => 
        set({ 
          isAuthenticated: false, 
          profile: null, 
          resume: null, 
          scores: { mcq: null, voice: null, code: null } 
        }),

      setResume: (data) => 
        set({ resume: data }),

      setTargetRole: (role) => 
        set((state) => ({
          profile: state.profile ? { ...state.profile, targetRole: role } : null
        })),

      updateScore: (type, score) => 
        set((state) => ({
          scores: { ...state.scores, [type]: score }
        })),
    }),
    {
      name: "vvip-neural-storage", // Unique key for localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // We persist everything except the computed 'currentLevel' function
        isAuthenticated: state.isAuthenticated,
        profile: state.profile,
        resume: state.resume,
        scores: state.scores,
      }),
    }
  )
);