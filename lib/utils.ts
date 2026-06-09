import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function getInitials(name: string): string {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    Paid: "badge-green", Partial: "badge-yellow", Pending: "badge-red", Overdue: "badge-red",
    Active: "badge-green", Inactive: "badge-gray", "Checked Out": "badge-gray",
    Present: "badge-green", Absent: "badge-red", Leave: "badge-blue", Late: "badge-yellow",
    New: "badge-red", "In Progress": "badge-yellow", Resolved: "badge-green",
    Approved: "badge-green", Rejected: "badge-red",
    Inside: "badge-green", Completed: "badge-gray",
    Available: "badge-green", Full: "badge-red", Maintenance: "badge-yellow",
  };
  return map[status] || "badge-gray";
}

export function getPriorityColor(priority: string): string {
  const map: Record<string, string> = {
    Low: "badge-green", Medium: "badge-yellow", High: "badge-red", Critical: "badge-red",
  };
  return map[priority] || "badge-gray";
}
