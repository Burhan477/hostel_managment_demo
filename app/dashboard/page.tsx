"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { stats, monthlyRevenue, monthlyAttendance, studentGrowth, occupancyData, feeStatusData } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import {
  Users, BedDouble, ClipboardCheck, CreditCard, Calendar, MessageSquare,
  UserCheck, Bell, TrendingUp, Plus, Home, ArrowRight, CheckCircle2,
  XCircle, Clock, AlertCircle
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import Link from "next/link";

const recentActivity = [
  { img: "https://i.pravatar.cc/100?img=5",  type: "New tenant added",      text: "Aarav Sharma joined Room 201",                   time: "2m ago",  color: "bg-indigo-50 dark:bg-indigo-950",  dot: "bg-indigo-500" },
  { img: "https://i.pravatar.cc/100?img=6",  type: "Rent paid",             text: "₹8,000 received from Priya Agarwal",              time: "1h ago",  color: "bg-emerald-50 dark:bg-emerald-950", dot: "bg-emerald-500" },
  { img: "https://i.pravatar.cc/100?img=7",  type: "Room allocated",        text: "Room 305 assigned to Arjun Patel",                time: "28m ago", color: "bg-purple-50 dark:bg-purple-950",   dot: "bg-purple-500" },
  { img: "https://i.pravatar.cc/100?img=8",  type: "Visitor entry",         text: "Ramesh Sharma visited Rohan Verma",               time: "1h ago",  color: "bg-blue-50 dark:bg-blue-950",       dot: "bg-blue-500" },
  { img: "https://i.pravatar.cc/100?img=9",  type: "Leave approved",        text: "Deepak Mishra leave approved (Jun 12–15)",        time: "2h ago",  color: "bg-amber-50 dark:bg-amber-950",     dot: "bg-amber-500" },
  { img: "https://i.pravatar.cc/100?img=10", type: "Complaint resolved",    text: "Electricity issue resolved in Room 102",          time: "3h ago",  color: "bg-rose-50 dark:bg-rose-950",       dot: "bg-rose-500" },
  { img: "https://i.pravatar.cc/100?img=11", type: "Notice posted",         text: "Water supply interruption notice published",      time: "4h ago",  color: "bg-orange-50 dark:bg-orange-950",   dot: "bg-orange-500" },
];

const quickActions = [
  { label: "Add Student",     href: "/students",  icon: Plus,       color: "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200" },
  { label: "Allocate Room",   href: "/rooms",     icon: Home,       color: "bg-violet-600 hover:bg-violet-700 shadow-violet-200" },
  { label: "Record Payment",  href: "/fees",      icon: CreditCard, color: "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200" },
  { label: "Create Notice",   href: "/notices",   icon: Bell,       color: "bg-amber-500 hover:bg-amber-600 shadow-amber-200" },
];

const COLORS = ["#6366f1", "#e2e8f0"];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function getTodayStr() {
  return new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export default function DashboardPage() {
  return (
    <AppLayout title="Dashboard">
      <div className="space-y-6">

        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="https://i.pravatar.cc/80?img=15" alt="Admin" className="w-14 h-14 rounded-2xl object-cover ring-4 ring-indigo-50 dark:ring-indigo-950 hidden sm:block" />
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {getGreeting()}, Admin 👋
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                Here's what's happening at Sunrise Hostel today.
              </p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs text-slate-400">{getTodayStr()}</p>
            <div className="flex items-center gap-2 mt-2 justify-end flex-wrap">
              {quickActions.map(a => (
                <Link key={a.label} href={a.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-white text-xs font-semibold transition-all shadow-sm dark:shadow-none ${a.color}`}>
                  <a.icon size={13} />
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile quick actions */}
        <div className="flex gap-2 flex-wrap md:hidden">
          {quickActions.map(a => (
            <Link key={a.label} href={a.href}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-white text-xs font-semibold ${a.color}`}>
              <a.icon size={13} />
              {a.label}
            </Link>
          ))}
        </div>

        {/* Stats Row 1 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard title="Total Students"    value={stats.totalStudents}    icon={Users}         iconColor="text-indigo-600"  iconBg="bg-indigo-50 dark:bg-indigo-950"  trend={{ value: 8,  label: "this month" }} />
          <StatCard title="Active Students"   value={stats.activeStudents}   icon={CheckCircle2}  iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" />
          <StatCard title="Occupied Beds"     value={`${stats.occupiedBeds}/${stats.totalBeds}`} icon={BedDouble} iconColor="text-violet-600" iconBg="bg-violet-50 dark:bg-violet-950" subtitle={`${stats.availableBeds} available`} />
          <StatCard title="Today's Attendance" value={`${Math.round(stats.todayPresent / stats.totalStudents * 100)}%`} icon={ClipboardCheck} iconColor="text-teal-600" iconBg="bg-teal-50 dark:bg-teal-950" subtitle={`${stats.todayPresent} present`} />
          <StatCard title="Monthly Collection" value={stats.monthlyFeeCollection} icon={CreditCard} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" isCurrency trend={{ value: 12, label: "vs last month" }} />
          <StatCard title="Pending Fees"      value={stats.pendingFees}      icon={AlertCircle}   iconColor="text-red-600"    iconBg="bg-red-50 dark:bg-red-950"    isCurrency />
        </div>

        {/* Stats Row 2 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total Deposits"   value={stats.totalDeposits}  icon={TrendingUp}  iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" isCurrency />
          <StatCard title="Leave Requests"   value={stats.activeLeaves}   icon={Calendar}    iconColor="text-orange-600" iconBg="bg-orange-50 dark:bg-orange-950" subtitle="Pending approval" />
          <StatCard title="Active Complaints" value={stats.activeComplaints} icon={MessageSquare} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-950" />
          <StatCard title="Today's Visitors"  value={stats.todayVisitors}  icon={UserCheck}   iconColor="text-blue-600"   iconBg="bg-blue-50 dark:bg-blue-950" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Monthly Revenue */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="section-title">Monthly Fee Collection</h3>
                <p className="text-xs text-slate-500 mt-0.5">Revenue vs Target</p>
              </div>
              <span className="badge-green text-xs">+12% this month</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyRevenue} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="colRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: number) => [`₹${(v/100000).toFixed(2)}L`, ""]} contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }} />
                <Area type="monotone" dataKey="revenue" name="Collected" stroke="#6366f1" strokeWidth={2.5} fill="url(#colRevenue)" />
                <Area type="monotone" dataKey="target"  name="Target"    stroke="#10b981" strokeWidth={2}   strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Occupancy Donut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5 flex flex-col">
            <h3 className="section-title mb-0.5">Occupancy Overview</h3>
            <p className="text-xs text-slate-500 mb-4">Out of {stats.totalBeds} total beds</p>
            <div className="flex-1 flex items-center justify-center">
              <div className="relative">
                <ResponsiveContainer width={170} height={170}>
                  <PieChart>
                    <Pie data={occupancyData} cx="50%" cy="50%" innerRadius={52} outerRadius={75} paddingAngle={4} dataKey="value" startAngle={90} endAngle={-270}>
                      {occupancyData.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">95%</span>
                  <span className="text-xs text-slate-500">Occupied</span>
                </div>
              </div>
            </div>
            <div className="space-y-2.5 mt-4">
              {[
                { label: "Occupied", value: stats.occupiedBeds, color: "bg-indigo-500" },
                { label: "Available", value: stats.availableBeds, color: "bg-slate-200 dark:bg-slate-700" },
              ].map(d => (
                <div key={d.label} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${d.color}`} />
                    <span className="text-slate-600 dark:text-slate-400 text-xs">{d.label}</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white text-xs">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Attendance */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-0.5">Attendance Trend</h3>
            <p className="text-xs text-slate-500 mb-5">Monthly attendance percentage</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyAttendance} margin={{ top: 0, right: 5, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="present" name="Present" fill="#6366f1" radius={[5, 5, 0, 0]} />
                <Bar dataKey="absent"  name="Absent"  fill="#f87171" radius={[5, 5, 0, 0]} />
                <Bar dataKey="leave"   name="Leave"   fill="#fbbf24" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Fee Status */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-0.5">Rent Collection</h3>
            <p className="text-xs text-slate-500 mb-4">Fee status distribution</p>
            <ResponsiveContainer width="100%" height={170}>
              <PieChart>
                <Pie data={feeStatusData} cx="50%" cy="50%" outerRadius={68} paddingAngle={3} dataKey="value">
                  {feeStatusData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {feeStatusData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-slate-500 truncate">{d.name}</span>
                  <span className="font-bold text-slate-900 dark:text-white ml-auto">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="section-title">Recent Activity</h3>
              <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <img src={a.img} alt="" className="w-9 h-9 rounded-xl object-cover" />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${a.dot} rounded-full ring-2 ring-white dark:ring-slate-900`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">{a.type}</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 truncate">{a.text}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-400 flex-shrink-0">
                    <Clock size={11} />
                    {a.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Growth */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5 flex flex-col">
            <h3 className="section-title mb-0.5">Student Growth</h3>
            <p className="text-xs text-slate-500 mb-4">Last 18 months</p>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={studentGrowth} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="colStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[220, 310]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }} />
                <Area type="monotone" dataKey="students" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#colStudents)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-3 text-center">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl py-2.5">
                <p className="text-xl font-extrabold text-slate-900 dark:text-white">300</p>
                <p className="text-[10px] text-slate-500 mt-0.5">Current</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-950/50 rounded-xl py-2.5">
                <p className="text-xl font-extrabold text-emerald-600">+25%</p>
                <p className="text-[10px] text-slate-500 mt-0.5">YoY Growth</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
