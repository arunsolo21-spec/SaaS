import { useState, useEffect, useRef, useCallback } from "react";

interface MicStreamState {
  isRecording: boolean;
  permission: "prompt" | "granted" | "denied";
  error: string | null;
  volume: number; // 0-100 for visualizers
}

export function useMicStream() {
  const [state, setState] = useState<MicStreamState>({
    isRecording: false,
    permission: "prompt",
    error: null,
    volume: 0,
  });

  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const analyzeAudio = useCallback(() => {
    if (!analyserRef.current) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    const average = dataArray.reduce((acc, val) => acc + val, 0) / dataArray.length;
    
    // Normalize to 0-100 and dampen jitter
    setState((prev) => ({ ...prev, volume: Math.min(100, Math.round(average * 1.5)) }));

    animationFrameRef.current = requestAnimationFrame(analyzeAudio);
  }, []);

  const startRecording = useCallback(async (onDataAvailable?: (data: Blob) => void) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: { 
          echoCancellation: true, 
          noiseSuppression: true, 
          autoGainControl: true 
        } 
      });

      streamRef.current = stream;
      setState((prev) => ({ ...prev, permission: "granted", error: null }));

      // Setup Audio Analysis for Visualizer
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      
      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      analyzeAudio();

      // Setup Recorder
      const mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0 && onDataAvailable) {
          onDataAvailable(event.data);
        }
      };

      mediaRecorder.start(100); // Chunk every 100ms for real-time streaming
      setState((prev) => ({ ...prev, isRecording: true }));

    } catch (err) {
      console.error("Mic access denied:", err);
      setState((prev) => ({ 
        ...prev, 
        permission: "denied", 
        error: "Microphone access denied. Please check system settings." 
      }));
    }
  }, [analyzeAudio]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && state.isRecording) {
      mediaRecorderRef.current.stop();
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
    }

    streamRef.current = null;
    mediaRecorderRef.current = null;
    setState((prev) => ({ ...prev, isRecording: false, volume: 0 }));
  }, [state.isRecording]);

  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, []);

  return {
    ...state,
    startRecording,
    stopRecording,
  };
}