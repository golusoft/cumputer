"use client";

import { cn } from "@/lib/utils";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {/* Mesh gradient blobs */}
      <div className="absolute -top-1/2 left-1/4 w-[800px] h-[800px] rounded-full bg-violet-600/30 blur-[120px] animate-glow" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-cyan-500/20 blur-[120px] animate-glow [animation-delay:1s]" />
      <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] rounded-full bg-fuchsia-600/20 blur-[120px] animate-glow [animation-delay:2s]" />
      {/* Grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40" />
      {/* Noise */}
      <div className="absolute inset-0 bg-noise opacity-[0.015]" />
    </div>
  );
}
