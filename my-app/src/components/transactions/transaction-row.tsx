import { Amount } from "@/components/ui/amount";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/cn";

type TransactionRowProps = {
  title: string;
  category: string;
  date: string;
  amountPaise: number;
  type: "INCOME" | "EXPENSE" | "INVESTMENT";
  paymentMethod: string;
  compact?: boolean;
  onDark?: boolean;
};

function formatWhen(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function TransactionRow({
  title,
  category,
  date,
  amountPaise,
  type,
  paymentMethod,
  compact,
  onDark,
}: TransactionRowProps) {
  const content = (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold",
          onDark ? "bg-white/12 text-white" : "bg-slate-100 text-slate-700",
        )}
      >
        {category.slice(0, 1)}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate font-medium",
            onDark ? "text-white" : "text-slate-900",
          )}
        >
          {title}
        </p>
        <p
          className={cn(
            "truncate text-xs",
            onDark ? "text-white/60" : "text-slate-500",
          )}
        >
          {formatWhen(date)} · {paymentMethod}
        </p>
      </div>
      <Amount
        paise={amountPaise}
        type={type}
        signed
        className={cn("text-sm font-semibold sm:text-base", onDark && type === "EXPENSE" && "text-white")}
      />
    </div>
  );

  if (compact) return content;

  return (
    <GlassCard variant="surface" className="p-4">
      {content}
    </GlassCard>
  );
}