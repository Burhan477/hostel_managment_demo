"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, BedDouble, ClipboardCheck, CreditCard,
  Calendar, UserCheck, MessageSquare, Bell, BarChart3, Settings,
  Building2, X, ChevronRight, Zap, Lock
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard",       icon: LayoutDashboard, href: "/dashboard" },
  { label: "Students",        icon: Users,           href: "/students" },
  { label: "Rooms & Beds",    icon: BedDouble,       href: "/rooms" },
  { label: "Attendance",      icon: ClipboardCheck,  href: "/attendance" },
  { label: "Fees & Payments", icon: CreditCard,      href: "/fees" },
  { label: "Leave Management",icon: Calendar,        href: "/leaves" },
  { label: "Visitors",        icon: UserCheck,       href: "/visitors" },
  { label: "Complaints",      icon: MessageSquare,   href: "/complaints" },
  { label: "Notice Board",    icon: Bell,            href: "/notices" },
  { label: "Analytics",       icon: BarChart3,       href: "/analytics" },
  { label: "Settings",        icon: Settings,        href: "/settings" },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={onClose} />
      )}

      <aside className={cn(
        "fixed top-0 left-0 h-full z-40 flex flex-col w-64",
        "bg-white dark:bg-slate-900",
        "border-r border-slate-100 dark:border-slate-800",
        "transition-transform duration-300 ease-in-out",
        "lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
      )}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100 dark:border-slate-800">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-200 dark:shadow-none">
            <Building2 size={16} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white leading-none">HostelOS</p>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide mt-0.5">Admin Suite</p>
          </div>
          <button onClick={onClose} className="ml-auto lg:hidden p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
            <X size={15} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5">
          {navItems.map(item => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group",
                  isActive
                    ? "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <item.icon
                  size={17}
                  className={cn(
                    "flex-shrink-0 transition-colors",
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                  )}
                />
                <span className="flex-1 text-[13px]">{item.label}</span>
                {isActive && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />}
              </Link>
            );
          })}
        </nav>

        {/* Upgrade Banner */}
        <div className="px-3 pb-3">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-4">
            {/* Decorative circles */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
            <div className="absolute -bottom-6 -left-4 w-24 h-24 bg-white/10 rounded-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1.5">
                <Zap size={14} className="text-yellow-300" />
                <p className="text-xs font-bold text-white">Upgrade to Pro</p>
              </div>
              <p className="text-[11px] text-indigo-200 mb-3 leading-relaxed">
                Unlock unlimited students & advanced analytics.
              </p>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-1.5 rounded-xl transition-colors backdrop-blur-sm border border-white/20">
                Upgrade
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-3 pb-4 border-t border-slate-100 dark:border-slate-800 pt-3">
          <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
            <img
              src="https://i.pravatar.cc/80?img=15"
              alt="Admin"
              className="w-8 h-8 rounded-xl object-cover flex-shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">Admin</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">admin@sunrise.com</p>
            </div>
            <Settings size={14} className="text-slate-400 flex-shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
}
