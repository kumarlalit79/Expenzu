import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  variant?: "glass" | "glass-strong" | "surface";
};

export function GlassCard({
  children,
  className,
  variant = "glass",
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl",
        variant === "glass" && "glass-panel",
        variant === "glass-strong" && "glass-panel-strong",
        variant === "surface" && "surface-card",
        className,
      )}
        className,
      )}
    >
      {children}
    </div>
  );
}