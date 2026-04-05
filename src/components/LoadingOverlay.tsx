"use client";

import { Loader2 } from "lucide-react";

interface LoadingOverlayProps {
  message?: string;
}

export default function LoadingOverlay({
  message = "Processing…",
}: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="card p-8 flex flex-col items-center gap-4 text-center max-w-xs w-full">
        {/* Animated rings */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-purple-500/20" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-500 animate-spin" />
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-blue-400 animate-spin [animation-duration:0.7s]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-white animate-spin" />
          </div>
        </div>
        <div>
          <p className="font-semibold text-white text-lg">{message}</p>
          <p className="text-white/40 text-sm mt-1">This may take a few seconds</p>
        </div>
        {/* Progress bar */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-shimmer bg-[length:200%_100%]" />
        </div>
      </div>
    </div>
  );
}
