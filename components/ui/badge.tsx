import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "glow";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "bg-primary/10 text-primary-300 border border-primary/20",
        variant === "outline" && "border border-white/15 text-foreground/80",
        variant === "glow" &&
          "border border-white/10 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 text-foreground/90 backdrop-blur-md",
        className
      )}
      {...props}
    />
  );
}
