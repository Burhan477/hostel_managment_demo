"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { attendance, students, monthlyAttendance } from "@/lib/mockData";
import { getStatusColor, getInitials } from "@/lib/utils";
import { ClipboardCheck, Search, CheckCircle2, XCircle, Clock, Calendar, Download, RefreshCw } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, LineChart, Line } from "recharts";
import type { AttendanceStatus } from "@/lib/types";

const statusOptions: AttendanceStatus[] = ["Present", "Absent", "Leave", "Late"];

export default function AttendancePage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AttendanceStatus | "All">("All");
  const [localAttendance, setLocalAttendance] = useState(attendance);

  const present = localAttendance.filter(a => a.status === "Present").length;
  const absent = localAttendance.filter(a => a.status === "Absent").length;
  const leave = localAttendance.filter(a => a.status === "Leave").length;
  const late = localAttendance.filter(a => a.status === "Late").length;
  const total = localAttendance.length;

  const filtered = useMemo(() => localAttendance.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.studentName.toLowerCase().includes(q) || a.roomNumber.includes(q);
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    return matchSearch && matchStatus;
  }), [search, statusFilter, localAttendance]);

  const toggleStatus = (id: string) => {
    setLocalAttendance(prev => prev.map(a => {
      if (a.id !== id) return a;
      const cycle: AttendanceStatus[] = ["Present", "Absent", "Leave", "Late"];
      const next = cycle[(cycle.indexOf(a.status) + 1) % cycle.length];
      return { ...a, status: next };
    }));
  };

  const weeklyData = [
    { day: "Mon", present: 265, absent: 20, leave: 15 },
    { day: "Tue", present: 272, absent: 18, leave: 10 },
    { day: "Wed", present: 258, absent: 25, leave: 17 },
    { day: "Thu", present: 280, absent: 14, leave: 6 },
    { day: "Fri", present: 270, absent: 19, leave: 11 },
    { day: "Sat", present: 245, absent: 35, leave: 20 },
    { day: "Sun", present: 210, absent: 60, leave: 30 },
  ];

  return (
    <AppLayout title="Attendance">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Present Today" value={present} icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" subtitle={`${Math.round(present / total * 100)}% of total`} />
          <StatCard title="Absent Today" value={absent} icon={XCircle} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-950" />
          <StatCard title="On Leave" value={leave} icon={Calendar} iconColor="text-blue-600" iconBg="bg-blue-50 dark:bg-blue-950" />
          <StatCard title="Late Today" value={late} icon={Clock} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Weekly Attendance</h3>
            <p className="text-sm text-slate-500 mb-4">This week's daily breakdown</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyData} margin={{ top: 0, right: 5, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="present" name="Present" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="leave" name="Leave" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Monthly Trend</h3>
            <p className="text-sm text-slate-500 mb-4">Average attendance %</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyAttendance} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" domain={[80, 100]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="present" name="Present %" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4, fill: "#10b981" }} />
                <Line type="monotone" dataKey="absent" name="Absent %" stroke="#ef4444" strokeWidth={2} dot={{ r: 3, fill: "#ef4444" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
          {/* Toolbar */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
              <Search size={15} className="text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search student or room..." className="bg-transparent text-sm outline-none w-44 text-slate-900 dark:text-white placeholder-slate-400" />
            </div>
            <div className="flex gap-2">
              {(["All", ...statusOptions] as const).map(s => (
                <button key={s} onClick={() => setStatusFilter(s as AttendanceStatus | "All")}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${statusFilter === s ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                  {s}
                </button>
              ))}
            </div>
            <div className="ml-auto flex gap-2">
              <button className="btn-secondary text-xs"><RefreshCw size={13} /> Mark All Present</button>
              <button className="btn-secondary text-xs"><Download size={13} /> Export</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="table-th">Student</th>
                  <th className="table-th">Room</th>
                  <th className="table-th">Date</th>
                  <th className="table-th">Status</th>
                  <th className="table-th text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 30).map(a => (
                  <tr key={a.id} className="table-row">
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://i.pravatar.cc/100?img=${(parseInt(a.id.replace("att-","")) % 70) + 1}`}
                          alt={a.studentName}
                          className="w-8 h-8 rounded-xl object-cover flex-shrink-0"
                        />
                        <span className="font-medium text-sm text-slate-900 dark:text-white">{a.studentName}</span>
                      </div>
                    </td>
                    <td className="table-td font-semibold">{a.roomNumber}</td>
                    <td className="table-td text-slate-500">{a.date}</td>
                    <td className="table-td"><span className={getStatusColor(a.status)}>{a.status}</span></td>
                    <td className="table-td text-right">
                      <button onClick={() => toggleStatus(a.id)} className="btn-secondary text-xs py-1.5 px-3">
                        <RefreshCw size={11} /> Toggle
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 text-xs text-slate-500">
            Showing {Math.min(30, filtered.length)} of {filtered.length} records
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
