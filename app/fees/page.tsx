"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import ProgressBar from "@/components/ui/ProgressBar";
import { payments, students, monthlyRevenue, stats } from "@/lib/mockData";
import { formatCurrency, formatDate, getStatusColor, getInitials } from "@/lib/utils";
import {
  CreditCard, Search, TrendingUp, TrendingDown, AlertCircle,
  Download, Plus, CheckCircle2, Clock, FileText, Eye
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import type { Student } from "@/lib/types";

export default function FeesPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"overview" | "pending" | "history">("overview");

  const pendingStudents = students.filter(s => s.feeStatus !== "Paid");
  const overdueStudents = students.filter(s => s.feeStatus === "Overdue");
  const totalCollected = payments.reduce((a, p) => a + p.amount, 0);
  const totalPending = students.reduce((a, s) => a + s.pendingAmount, 0);

  const paymentMethodData = [
    { name: "UPI", value: 45, color: "#6366f1" },
    { name: "Cash", value: 30, color: "#10b981" },
    { name: "Bank Transfer", value: 18, color: "#f59e0b" },
    { name: "Card", value: 7, color: "#8b5cf6" },
  ];

  const filteredPayments = useMemo(() =>
    payments.filter(p => !search || p.studentName.toLowerCase().includes(search.toLowerCase()) || p.receiptNo.toLowerCase().includes(search.toLowerCase()))
  , [search]);

  const filteredPending = useMemo(() =>
    pendingStudents.filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()))
  , [search, pendingStudents]);

  return (
    <AppLayout title="Fees & Payments">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <StatCard title="Monthly Collection" value={stats.monthlyFeeCollection} icon={TrendingUp} isCurrency iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" trend={{ value: 12, label: "vs last month" }} />
          <StatCard title="Total Pending" value={totalPending} icon={AlertCircle} isCurrency iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-950" />
          <StatCard title="Overdue Students" value={overdueStudents.length} icon={Clock} iconColor="text-rose-600" iconBg="bg-rose-50 dark:bg-rose-950" />
          <StatCard title="Total Deposits" value={students.reduce((a, s) => a + s.depositAmount, 0)} icon={CreditCard} isCurrency iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" />
          <StatCard title="Payments Recorded" value={payments.length} icon={CheckCircle2} iconColor="text-teal-600" iconBg="bg-teal-50 dark:bg-teal-950" />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-1">Revenue Trend</h3>
            <p className="text-sm text-slate-500 mb-4">Monthly collection vs target</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthlyRevenue} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="feeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip formatter={(v: number) => [`₹${(v / 100000).toFixed(2)}L`, ""]} contentStyle={{ borderRadius: 12, border: "none" }} />
                <Area type="monotone" dataKey="revenue" name="Collected" stroke="#6366f1" strokeWidth={2.5} fill="url(#feeGrad)" />
                <Area type="monotone" dataKey="target" name="Target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-card p-5">
            <h3 className="section-title mb-4">Payment Methods</h3>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={paymentMethodData} cx="50%" cy="50%" outerRadius={60} dataKey="value" paddingAngle={3}>
                  {paymentMethodData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, ""]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {paymentMethodData.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                    <span className="text-slate-600 dark:text-slate-400 text-xs">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white text-xs">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex border-b border-slate-100 dark:border-slate-800 px-4">
            {(["overview", "pending", "history"] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3.5 text-sm font-medium capitalize border-b-2 transition-colors ${tab === t ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}>
                {t === "overview" ? "Recent Payments" : t === "pending" ? `Pending (${pendingStudents.length})` : "Payment History"}
              </button>
            ))}
          </div>

          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex gap-3">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5 flex-1 max-w-xs">
              <Search size={15} className="text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search student or receipt..." className="bg-transparent text-sm outline-none flex-1 text-slate-900 dark:text-white placeholder-slate-400" />
            </div>
            <div className="ml-auto flex gap-2">
              <button className="btn-secondary"><Download size={14} /> Export</button>
              <button className="btn-primary"><Plus size={14} /> Record Payment</button>
            </div>
          </div>

          <div className="overflow-x-auto">
            {(tab === "overview" || tab === "history") && (
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="table-th">Receipt No</th>
                    <th className="table-th">Student</th>
                    <th className="table-th">Date</th>
                    <th className="table-th">Mode</th>
                    <th className="table-th">Amount</th>
                    <th className="table-th">Balance</th>
                    <th className="table-th">Status</th>
                    <th className="table-th text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.slice(0, 20).map(p => (
                    <tr key={p.id} className="table-row">
                      <td className="table-td font-mono text-xs text-indigo-600 dark:text-indigo-400">{p.receiptNo}</td>
                      <td className="table-td">
                        <div className="flex items-center gap-2">
                          <img
                            src={`https://i.pravatar.cc/100?img=${(parseInt(p.id.replace("pay-","")) % 70) + 1}`}
                            alt={p.studentName}
                            className="w-7 h-7 rounded-lg object-cover flex-shrink-0"
                          />
                          <span className="font-medium text-sm">{p.studentName}</span>
                        </div>
                      </td>
                      <td className="table-td text-sm">{formatDate(p.date)}</td>
                      <td className="table-td">
                        <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{p.mode}</span>
                      </td>
                      <td className="table-td font-semibold text-emerald-600">{formatCurrency(p.amount)}</td>
                      <td className="table-td text-sm text-slate-500">{formatCurrency(p.remainingBalance)}</td>
                      <td className="table-td">
                        <span className={getStatusColor(p.status === "Completed" ? "Paid" : "Partial")}>{p.status}</span>
                      </td>
                      <td className="table-td text-right">
                        <button className="btn-secondary text-xs py-1 px-2"><FileText size={12} /> Receipt</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === "pending" && (
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="table-th">Student</th>
                    <th className="table-th">Room</th>
                    <th className="table-th">Total Fee</th>
                    <th className="table-th">Received</th>
                    <th className="table-th">Pending</th>
                    <th className="table-th">Due Date</th>
                    <th className="table-th">Status</th>
                    <th className="table-th text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPending.slice(0, 20).map(s => (
                    <tr key={s.id} className="table-row">
                      <td className="table-td">
                        <div className="flex items-center gap-2">
                          <img
                            src={`https://i.pravatar.cc/100?img=${(parseInt(s.id.replace("student-","")) % 70) + 1}`}
                            alt={s.name}
                            className="w-7 h-7 rounded-lg object-cover flex-shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-sm text-slate-900 dark:text-white">{s.name}</p>
                            <p className="text-xs text-slate-500">{s.studentId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="table-td font-semibold">{s.roomNumber}</td>
                      <td className="table-td">{formatCurrency(s.totalFee)}</td>
                      <td className="table-td text-emerald-600 font-semibold">{formatCurrency(s.amountReceived)}</td>
                      <td className="table-td text-red-600 font-semibold">{formatCurrency(s.pendingAmount)}</td>
                      <td className="table-td text-xs">{formatDate(s.nextDueDate)}</td>
                      <td className="table-td"><span className={getStatusColor(s.feeStatus)}>{s.feeStatus}</span></td>
                      <td className="table-td text-right">
                        <button className="btn-primary text-xs py-1.5 px-3"><CreditCard size={12} /> Collect</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
