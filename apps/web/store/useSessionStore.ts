import { create } from "zustand";

// --- Types ---

export type SenderType = "user" | "ai" | "system";

export interface TranscriptMessage {
  id: string;
  sender: SenderType;
  text: string;
  timestamp: number;
  isFinal: boolean; // True = finalized text, False = currently streaming
}

interface SessionState {
  // Session Metadata
  sessionId: string | null;
  status: "idle" | "connecting" | "active" | "paused" | "completed";
  startTime: number | null;
  
  // Live Data
  transcript: TranscriptMessage[];
  micStatus: "muted" | "active";
  aiStatus: "listening" | "processing" | "speaking" | "idle";
  
  // Real-time Metrics (for HUD)
  latencyMs: number;
  connectionQuality: "excellent" | "good" | "poor" | "offline";

  // Actions
  initSession: (id: string) => void;
  endSession: () => void;
  addMessage: (message: Omit<TranscriptMessage, "timestamp">) => void;
  updateStreamingMessage: (id: string, text: string) => void;
  setAiStatus: (status: SessionState["aiStatus"]) => void;
  toggleMic: () => void;
  setLatency: (ms: number) => void;
}

// --- Store ---

export const useSessionStore = create<SessionState>((set, get) => ({
  // Initial State
  sessionId: null,
  status: "idle",
  startTime: null,
  transcript: [],
  micStatus: "active", // Mic active by default on entry
  aiStatus: "idle",
  latencyMs: 0,
  connectionQuality: "good",

  // Actions
  initSession: (id) => 
    set({ 
      sessionId: id, 
      status: "active", 
      startTime: Date.now(), 
      transcript: [],
      aiStatus: "idle"
    }),

  endSession: () => 
    set({ status: "completed", micStatus: "muted" }),

  addMessage: (msg) => 
    set((state) => ({
      transcript: [
        ...state.transcript, 
        { ...msg, timestamp: Date.now() }
      ]
    })),

  updateStreamingMessage: (id, text) => 
    set((state) => ({
      transcript: state.transcript.map((msg) => 
        msg.id === id ? { ...msg, text: text } : msg
      )
    })),

  setAiStatus: (status) => 
    set({ aiStatus: status }),

  toggleMic: () => 
    set((state) => ({ 
      micStatus: state.micStatus === "active" ? "muted" : "active" 
    })),

  setLatency: (ms) => 
    set({ 
      latencyMs: ms,
      connectionQuality: ms < 50 ? "excellent" : ms < 150 ? "good" : "poor"
    }),
}));