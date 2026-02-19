"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, AlertCircle } from "lucide-react";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

export default function UploadZone({ onFileSelect, isProcessing }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateAndSelect = (file: File) => {
    if (file.type !== "application/pdf") {
      setError("Protocol mismatch: PDF files only.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("File exceeds capacity (5MB limit).");
      return;
    }
    setError(null);
    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isProcessing) return;
    
    const file = e.dataTransfer.files[0];
    if (file) validateAndSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSelect(file);
  };

  return (
    <div className="w-full relative group">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInput}
        accept="application/pdf"
        className="hidden"
      />

      <motion.div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        animate={{
          borderColor: isDragging ? "#7C4DFF" : "#2A2A35",
          backgroundColor: isDragging ? "rgba(17, 17, 24, 0.8)" : "rgba(17, 17, 24, 0.4)",
          scale: isDragging ? 1.02 : 1,
        }}
        className={`
          relative h-64 w-full rounded-2xl border-2 border-dashed
          flex flex-col items-center justify-center cursor-pointer overflow-hidden
          transition-colors duration-300 backdrop-blur-sm
          ${isProcessing ? "opacity-50 pointer-events-none" : "hover:border-[#7C4DFF]/50"}
        `}
      >
        {/* Glow Effect on Drag */}
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#7C4DFF]/20 via-transparent to-transparent pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center text-center p-6">
          <div className="h-16 w-16 mb-6 rounded-full bg-[#161622] border border-[#2A2A35] flex items-center justify-center shadow-lg group-hover:shadow-[#7C4DFF]/20 transition-all duration-500">
            {isDragging ? (
              <UploadCloud className="h-8 w-8 text-[#7C4DFF] animate-bounce" />
            ) : (
              <FileText className="h-8 w-8 text-[#6F6F85] group-hover:text-[#E6E6EB] transition-colors" />
            )}
          </div>
          
          <h3 className="text-lg font-medium text-[#E6E6EB]">
            Drop Resume to Calibrate
          </h3>
          <p className="text-sm text-[#6F6F85] mt-2 max-w-xs mx-auto">
            Upload PDF to initiate deep skill extraction.
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-12 left-0 right-0 flex items-center justify-center gap-2 text-[#FF4444] text-sm font-medium"
          >
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}