import { useState, useEffect, useRef, useCallback } from "react";
import { useMicStream } from "./useMicStream";

type ConnectionStatus = "disconnected" | "connecting" | "connected" | "error";
type AiState = "idle" | "listening" | "processing" | "speaking";

export interface NeuralMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  isStreaming?: boolean;
}

export function useNeuralLink(sessionId: string) {
  const [status, setStatus] = useState<ConnectionStatus>("disconnected");
  const [aiState, setAiState] = useState<AiState>("idle");
  const [messages, setMessages] = useState<NeuralMessage[]>([]);
  const socketRef = useRef<WebSocket | null>(null);
  
  const { startRecording, stopRecording, volume, permission } = useMicStream();

  const connect = useCallback(() => {
    if (!sessionId) return;
    
    setStatus("connecting");
    
    // In production, this would be wss://api.your-saas.com/v1/voice/stream
    const socket = new WebSocket(`ws://localhost:8000/api/v1/interview/${sessionId}/ws`);
    socketRef.current = socket;

    socket.onopen = () => {
      setStatus("connected");
      setAiState("idle");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      switch (data.type) {
        case "transcript_update":
          setMessages((prev) => {
             // Logic to append or update streaming message
             const existing = prev.find(m => m.id === data.payload.id);
             if (existing) {
               return prev.map(m => m.id === data.payload.id ? { ...m, text: data.payload.text, isStreaming: !data.payload.isFinal } : m);
             }
             return [...prev, { id: data.payload.id, sender: data.payload.sender, text: data.payload.text, isStreaming: true }];
          });
          break;
          
        case "ai_state_change":
          setAiState(data.payload.state);
          break;
          
        case "audio_chunk":
          // Handle incoming AI voice buffer playback here
          // queueAudioChunk(data.payload.buffer);
          break;
      }
    };

    socket.onerror = (e) => {
      console.error("Neural Socket Error:", e);
      setStatus("error");
    };

    socket.onclose = () => {
      setStatus("disconnected");
    };

  }, [sessionId]);

  const disconnect = useCallback(() => {
    stopRecording();
    if (socketRef.current) {
      socketRef.current.close();
    }
  }, [stopRecording]);

  const toggleMic = useCallback(() => {
    if (aiState === "listening") {
      stopRecording();
      setAiState("processing");
      socketRef.current?.send(JSON.stringify({ type: "stop_listening" }));
    } else {
      startRecording((chunk) => {
        if (socketRef.current?.readyState === WebSocket.OPEN) {
          // Send binary audio data
          socketRef.current.send(chunk);
        }
      });
      setAiState("listening");
      socketRef.current?.send(JSON.stringify({ type: "start_listening" }));
    }
  }, [aiState, startRecording, stopRecording]);

  // Cleanup on unmount
  useEffect(() => {
    return () => disconnect();
  }, [disconnect]);

  return {
    status,
    aiState,
    messages,
    volume, // Export volume for the UI Visualizer
    permission,
    connect,
    disconnect,
    toggleMic
  };
}