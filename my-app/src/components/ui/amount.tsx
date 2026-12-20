import { formatINR } from "@/lib/money";
import { cn } from "@/lib/cn";

type AmountProps = {
  paise: number;
  className?: string;
  signed?: boolean;
  type?: "INCOME" | "EXPENSE" | "INVESTMENT" | "NEUTRAL";
};

export function Amount({ paise, className, signed, type = "NEUTRAL" }: AmountProps) {
  const prefix =
    signed && type === "INCOME"
      ? "+"
      : signed && (type === "EXPENSE" || type === "INVESTMENT")
        ? "−"
        : "";

  const colorClass =
    type === "INCOME"
      ? "text-emerald-500"
      : type === "EXPENSE"
        ? "text-slate-900"
        : type === "INVESTMENT"
          ? "text-sky-600"
          : "text-inherit";

  return (
    <span className={cn("tabular-nums tracking-tight", colorClass, className)}>
      {prefix}
      {formatINR(Math.abs(paise))}
    </span>
  );
}