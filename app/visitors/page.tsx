"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import { visitors, stats } from "@/lib/mockData";
import { formatDate, getStatusColor } from "@/lib/utils";
import { UserCheck, Search, Plus, Check, Users, Clock, CheckCircle2, Calendar } from "lucide-react";

export default function VisitorsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const todayVisitors = visitors.filter(v => v.date === today);
  const insideNow = visitors.filter(v => v.status === "Inside");

  const filtered = useMemo(() => visitors.filter(v => {
    const q = search.toLowerCase();
    const matchSearch = !q || v.visitorName.toLowerCase().includes(q) || v.studentName.toLowerCase().includes(q) || v.relationship.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All" || v.status === statusFilter;
    return matchSearch && matchStatus;
  }), [search, statusFilter]);

  return (
    <AppLayout title="Visitors">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Today's Visitors" value={stats.todayVisitors} icon={UserCheck} iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" />
          <StatCard title="Inside Hostel" value={insideNow.length} icon={Users} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" />
          <StatCard title="Completed Visits" value={visitors.filter(v => v.status === "Completed").length} icon={CheckCircle2} iconColor="text-teal-600" iconBg="bg-teal-50 dark:bg-teal-950" />
          <StatCard title="Monthly Visitors" value={visitors.length} icon={Calendar} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950" />
        </div>

        {/* Toolbar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
            <Search size={15} className="text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search visitor or student..." className="bg-transparent text-sm outline-none w-48 text-slate-900 dark:text-white placeholder-slate-400" />
          </div>
          <div className="flex gap-2">
            {["All", "Inside", "Completed"].map(f => (
              <button key={f} onClick={() => setStatusFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${statusFilter === f ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                {f}
              </button>
            ))}
          </div>
          <button onClick={() => setShowAdd(true)} className="btn-primary ml-auto"><Plus size={14} /> Log Visitor</button>
        </div>

        {/* Currently Inside */}
        {insideNow.length > 0 && (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4">
            <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              {insideNow.length} Visitor{insideNow.length > 1 ? "s" : ""} Currently Inside
            </h3>
            <div className="flex flex-wrap gap-2">
              {insideNow.slice(0, 8).map(v => (
                <div key={v.id} className="bg-white dark:bg-slate-900 rounded-xl px-3 py-2 border border-emerald-100 dark:border-emerald-900 text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">{v.visitorName}</span>
                  <span className="text-slate-500 ml-1">for {v.studentName.split(" ")[0]}</span>
                  <span className="text-emerald-600 ml-1">· {v.entryTime}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="table-th">Visitor</th>
                  <th className="table-th">Student</th>
                  <th className="table-th">Relationship</th>
                  <th className="table-th">Phone</th>
                  <th className="table-th">Purpose</th>
                  <th className="table-th">Entry</th>
                  <th className="table-th">Exit</th>
                  <th className="table-th">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 30).map(v => (
                  <tr key={v.id} className="table-row">
                    <td className="table-td">
                      <div className="flex items-center gap-2">
                        <img
                          src={`https://i.pravatar.cc/100?img=${(parseInt(v.id.replace("vis-","")) % 70) + 1}`}
                          alt={v.visitorName}
                          className="w-8 h-8 rounded-xl object-cover flex-shrink-0"
                        />
                        <span className="font-semibold text-sm text-slate-900 dark:text-white">{v.visitorName}</span>
                      </div>
                    </td>
                    <td className="table-td text-sm">{v.studentName}</td>
                    <td className="table-td">
                      <span className="badge badge-blue">{v.relationship}</span>
                    </td>
                    <td className="table-td text-sm text-slate-500">{v.phone}</td>
                    <td className="table-td text-sm text-slate-500 max-w-[130px] truncate">{v.purpose}</td>
                    <td className="table-td font-semibold text-sm">{v.entryTime}</td>
                    <td className="table-td text-sm text-slate-500">{v.exitTime || <span className="text-emerald-500">Still inside</span>}</td>
                    <td className="table-td"><span className={getStatusColor(v.status)}>{v.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 text-xs text-slate-500">
            Showing {Math.min(30, filtered.length)} of {filtered.length} visitor logs
          </div>
        </div>
      </div>

      {/* Add Visitor Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Log New Visitor" size="md">
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Visitor Name *</label>
              <input className="input-field" placeholder="Full name" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Phone Number</label>
              <input className="input-field" placeholder="+91 9876543210" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Relationship</label>
              <select className="input-field">
                {["Father","Mother","Brother","Sister","Uncle","Aunt","Friend","Guardian","Relative"].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Visiting Student</label>
              <input className="input-field" placeholder="Search student name or ID..." />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Entry Time</label>
              <input type="time" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Purpose</label>
              <select className="input-field">
                {["Family Visit","Document Collection","Health Check","Festival Visit","Admission Process","General Visit"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="btn-primary flex-1 justify-center bg-emerald-600 hover:bg-emerald-700"><Check size={14} /> Log Entry</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
