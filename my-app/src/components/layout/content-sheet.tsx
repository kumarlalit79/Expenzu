import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ContentSheet({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "-mx-4 mt-5 rounded-t-[2rem] bg-[var(--expenzu-surface)] px-4 pb-6 pt-5 shadow-[0_-20px_60px_rgba(5,25,55,0.15)] sm:-mx-5 sm:px-5 lg:mx-0 lg:rounded-[2rem]",
        className,
      )}
    >
      {children}
    </section>
  );
}