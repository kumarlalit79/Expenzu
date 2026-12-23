import { Amount } from "@/components/ui/amount";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/cn";
import { Pencil, Trash2 } from "lucide-react";

type TransactionRowProps = {
  title: string;
  category: string;
  date: string;
  amountPaise: number;
  type: "INCOME" | "EXPENSE" | "INVESTMENT";
  paymentMethod: string;
  compact?: boolean;
  onDark?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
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
  onEdit,
  onDelete,
}: TransactionRowProps) {
  const showActions = Boolean(onEdit || onDelete);
  const content = (
    <div className="flex items-center gap-3">
      <div
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-2xl text-sm font-semibold",
          onDark ? "bg-white/12 text-white" : "bg-white/10 text-white/90",
        )}
      >
        {category.slice(0, 1)}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "truncate font-medium",
            onDark ? "text-white" : "text-white",
          )}
        >
          {title}
        </p>
        <p
          className={cn(
            "truncate text-xs",
            onDark ? "text-white/60" : "text-white/55",
          )}
        >
          {formatWhen(date)} ·{" "}
          {type === "INCOME" || paymentMethod === "—"
            ? category
            : paymentMethod}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        {showActions ? (
          <div className="mr-1 flex items-center gap-0.5">
            {onEdit ? (
              <button
                type="button"
                onClick={onEdit}
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl transition",
                  onDark
                    ? "text-white/70 hover:bg-white/10 hover:text-white"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                )}
                aria-label="Edit transaction"
              >
                <Pencil className="size-4" />
              </button>
            ) : null}
            {onDelete ? (
              <button
                type="button"
                onClick={onDelete}
                className={cn(
                  "flex size-9 items-center justify-center rounded-xl transition",
                  onDark
                    ? "text-red-300/80 hover:bg-red-500/15 hover:text-red-200"
                    : "text-red-500/80 hover:bg-red-50 hover:text-red-600",
                )}
                aria-label="Delete transaction"
              >
                <Trash2 className="size-4" />
              </button>
            ) : null}
          </div>
        ) : null}
        <Amount
          paise={amountPaise}
          type={type}
          signed
          className={cn(
            "text-sm font-semibold sm:text-base",
            onDark && type === "EXPENSE" && "text-white",
          )}
        />
      </div>
    </div>
  );

  if (compact) return content;

  return (
    <GlassCard
      variant="surface"
      className={cn("p-4", onDark && "border-white/10")}
    >
      {content}
    </GlassCard>
  );
}