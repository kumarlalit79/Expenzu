import { cn } from "@/lib/cn";

/** Light fields on the dark app shell — avoids inheriting body `color`. */
export const lightFieldClass =
  "field-light rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-500 outline-none caret-slate-900";

export const lightFieldSmClass =
  "field-light rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 outline-none caret-slate-900";

/** Glass fields on auth screens. */
export const glassFieldClass =
  "field-glass rounded-2xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/65 outline-none caret-white";

export function lightField(className?: string) {
  return cn("w-full", lightFieldClass, className);
}

export function lightFieldSm(className?: string) {
  return cn("w-full", lightFieldSmClass, className);
}

export function glassField(className?: string) {
  return cn("w-full", glassFieldClass, className);
}