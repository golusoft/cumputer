import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Radha Computech home"
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 opacity-90 blur-[2px] transition-all group-hover:opacity-100 group-hover:blur-[6px]" />
        <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold text-lg shadow-lg">
          R
        </span>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display font-semibold text-base tracking-tight">
            Radha Computech
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Future Tech
          </span>
        </span>
      )}
    </Link>
  );
}
