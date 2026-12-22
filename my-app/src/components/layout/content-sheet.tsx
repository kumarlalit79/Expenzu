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
        "content-sheet -mx-4 mt-6 px-4 pb-8 pt-3 sm:-mx-5 sm:mt-7 sm:px-5 lg:mx-0 lg:pb-10",
        className,
      )}
    >
      {children}
    </section>
  );
}