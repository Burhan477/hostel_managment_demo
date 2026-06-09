"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { monthlyRevenue, monthlyAttendance, studentGrowth, occupancyData, feeStatusData, complaintData, stats } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, Users, BedDouble, ClipboardCheck, CreditCard, MessageSquare, BarChart3 } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";

const kpis = [
  { label: "Occupancy Rate", value: "95%", trend: "+2%", icon: BedDouble, color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-950" },
  { label: "Monthly Revenue", value: "₹18.5L", trend: "+12%", icon: CreditCard, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-950" },
  { label: "Attendance Rate", value: "91%", trend: "+1%", icon: ClipboardCheck, color: "text-teal-600", bg: "bg-teal-50 dark:bg-teal-950" },
  { label: "Fee Collection", value: "99%", trend: "+3%", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-950" },
  { label: "Student Growth", value: "+25%", trend: "YoY", icon: Users, color: "text-blue-600", bg: "bg-blue-50 dark:bg-blue-950" },
  { label: "Complaint Resolution", value: "72%", trend: "+8%", icon: MessageSquare, color: "text-rose-600", bg: "bg-rose-50 dark:bg-rose-950" },
];

const occupancyTrend = [
  { month: "Jan", occupancy: 88, target: 90 },
  { month: "Feb", occupancy: 89, target: 90 },
  { month: "Mar", occupancy: 91, target: 92 },
  { month: "Apr", occupancy: 93, target: 92 },
  { month: "May", occupancy: 94, target: 93 },
  { month: "Jun", occupancy: 95, target: 93 },
];

const studentDistribution = [
  { name: "B.Tech", value: 95 },
  { name: "BCA/MCA", value: 60 },
  { name: "B.Sc", value: 55 },
  { name: "B.Com/MBA", value: 45 },
  { name: "Medical", value: 30 },
  { name: "Others", value: 15 },
];

const radarData = [
  { subject: "Fee Collection", A: 99 },
  { subject: "Attendance", A: 91 },
  { subject: "Occupancy", A: 95 },
  { subject: "Complaints Resolved", A: 72 },
  { subject: "Leave Approval", A: 85 },
  { subject: "Student Satisfaction", A: 88 },
];

const COLORS = ["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"];

export default function AnalyticsPage() {
  return (
    <AppLayout title="Analytics">
      <div className="space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map(k => (
            <div key={k.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-4 text-center">
              <div className={`w-10 h-10 ${k.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                <k.icon size={18} className={k.color} />
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{k.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{k.label}</p>
              <span className="text-xs text-emerald-600 font-semibold">{k.trend}</span>
            </div>
          ))}
        </div>

        {/* Revenue + Occupancy */}
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Revenue Trend</h3>
            <p className="text-sm text-slate-500 mb-4">Monthly collection vs target</p>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: number) => [`₹${(v / 100000).toFixed(2)}L`]} contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" name="Collected" stroke="#6366f1" strokeWidth={2.5} fill="url(#g1)" />
                <Area type="monotone" dataKey="target" name="Target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Occupancy Trend</h3>
            <p className="text-sm text-slate-500 mb-4">Monthly occupancy vs target</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={occupancyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" domain={[85, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="occupancy" name="Occupancy %" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 4, fill: "#6366f1" }} />
                <Line type="monotone" dataKey="target" name="Target %" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance + Student Distribution */}
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Attendance Trend</h3>
            <p className="text-sm text-slate-500 mb-4">Monthly attendance percentage breakdown</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthlyAttendance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="present" name="Present" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[6, 6, 0, 0]} />
                <Bar dataKey="leave" name="Leave" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-4">Student by Course</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={studentDistribution} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={3}>
                  {studentDistribution.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {studentDistribution.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-slate-500">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fee Status + Complaint + Radar */}
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-4">Fee Status Distribution</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={feeStatusData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {feeStatusData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-3">
              {feeStatusData.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-slate-500 truncate">{d.name}</span>
                  <span className="font-semibold text-slate-900 dark:text-white ml-auto">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-4">Complaint Analytics</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={complaintData} cx="50%" cy="50%" outerRadius={70} dataKey="value" paddingAngle={4}>
                  {complaintData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-3">
              {complaintData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-slate-500">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-4">Hostel Performance</h3>
            <ResponsiveContainer width="100%" height={230}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#94a3b8" }} />
                <Radar dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student Growth */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
          <h3 className="section-title mb-1">Student Growth</h3>
          <p className="text-sm text-slate-500 mb-4">Total students enrolled over time</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={studentGrowth}>
              <defs>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[220, 310]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
              <Area type="monotone" dataKey="students" name="Students" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#g2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AppLayout>
  );
}
