import { formatINR } from "@/lib/money";
import { cn } from "@/lib/cn";

type Bubble = {
  name: string;
  percent: number;
  amountPaise: number;
  size: number;
};

export function ExpenseBubbles({ items }: { items: Bubble[] }) {
  if (!items.length) {
    return (
      <p className="py-12 text-center text-sm text-white/70">
        Add expenses to see category bubbles
      </p>
    );
  }

  return (
    <div className="relative mx-auto flex min-h-[320px] max-w-md flex-wrap items-center justify-center gap-3 py-4">
      {items.map((item, index) => (
        <div
          key={item.name}
          className={cn(
            "glass-panel-strong animate-float-soft flex flex-col items-center justify-center rounded-full text-center text-white shadow-lg shadow-slate-900/20",
          )}
          style={{
            width: item.size,
            height: item.size,
            animationDelay: `${index * 0.35}s`,
          }}
        >
          <span className="text-[10px] font-medium uppercase tracking-wide text-white/70">
            {item.name}
          </span>
          <span className="text-sm font-semibold">{item.percent}%</span>
        </div>
      ))}
    </div>
  );
}

export function ExpenseBubbleSummary({ items }: { items: Bubble[] }) {
  const total = items.reduce((sum, c) => sum + c.amountPaise, 0);
  if (!items.length) {
    return <p className="text-sm text-slate-500">No subcategory spending yet.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.name}
          className="rounded-2xl border border-slate-200/80 bg-white px-3 py-2.5"
        >
          <p className="text-xs text-slate-500">{item.name}</p>
          <p className="text-sm font-semibold text-slate-900">
            {formatINR(item.amountPaise)}
          </p>
        </div>
      ))}
      <div className="col-span-2 rounded-2xl bg-slate-900 px-4 py-3 text-white sm:col-span-3">
        <p className="text-xs text-white/60">Total expenses (analytics view)</p>
        <p className="text-2xl font-semibold tracking-tight">{formatINR(total)}</p>
      </div>
    </div>
  );
}