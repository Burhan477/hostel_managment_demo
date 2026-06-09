import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: string;
  showLabel?: boolean;
  label?: string;
}

export default function ProgressBar({ value, max = 100, color = "bg-indigo-500", height = "h-2", showLabel, label }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-slate-600 dark:text-slate-400">{label || "Progress"}</span>
          <span className="text-xs font-semibold text-slate-900 dark:text-white">{pct}%</span>
        </div>
      )}
      <div className={cn("w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden", height)}>
        <div
          className={cn("rounded-full transition-all duration-700", color, height)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
