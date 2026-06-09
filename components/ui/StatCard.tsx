"use client";
import { LucideIcon } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  trend?: { value: number; label: string };
  isCurrency?: boolean;
  subtitle?: string;
  onClick?: () => void;
}

export default function StatCard({
  title, value, icon: Icon, iconColor = "text-indigo-600",
  iconBg = "bg-indigo-50 dark:bg-indigo-950",
  trend, isCurrency, subtitle, onClick
}: StatCardProps) {
  const displayValue = isCurrency ? formatCurrency(Number(value)) : value;

  return (
    <div
      className={cn("stat-card cursor-default", onClick && "cursor-pointer")}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1 truncate">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{displayValue}</p>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
          {trend && (
            <div className={cn("flex items-center gap-1 mt-2 text-xs font-medium", trend.value >= 0 ? "text-emerald-600" : "text-red-500")}>
              {trend.value >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
              <span>{Math.abs(trend.value)}% {trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ml-3", iconBg)}>
          <Icon size={22} className={iconColor} />
        </div>
      </div>
    </div>
  );
}
