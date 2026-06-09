"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import { complaints } from "@/lib/mockData";
import { formatDate, getStatusColor, getPriorityColor, getInitials } from "@/lib/utils";
import { MessageSquare, Plus, Check, AlertCircle, Clock, CheckCircle2, Zap } from "lucide-react";
import type { Complaint } from "@/lib/types";

function ComplaintCard({ complaint, onStatusChange }: { complaint: Complaint; onStatusChange: (id: string, status: Complaint["status"]) => void }) {
  const categoryIcons: Record<string, string> = {
    Electricity: "⚡", Water: "💧", Cleaning: "🧹", Food: "🍽️",
    Internet: "🌐", Maintenance: "🔧", Security: "🔒", Other: "📋",
  };
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 shadow-card hover:shadow-card-hover transition-all">
      <div className="flex items-start gap-2 mb-3">
        <span className="text-xl">{categoryIcons[complaint.category] || "📋"}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={getPriorityColor(complaint.priority)}>{complaint.priority}</span>
            <span className="badge badge-purple text-xs">{complaint.category}</span>
          </div>
          <p className="text-sm font-medium text-slate-900 dark:text-white leading-snug">{complaint.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <img
          src={`https://i.pravatar.cc/100?img=${(parseInt(complaint.id.replace("comp-","")) % 70) + 1}`}
          alt={complaint.studentName}
          className="w-7 h-7 rounded-lg object-cover flex-shrink-0"
        />
        <div>
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{complaint.studentName}</p>
          <p className="text-xs text-slate-400">Room {complaint.roomNumber}</p>
        </div>
      </div>

      <div className="text-xs text-slate-400 mb-3">{formatDate(complaint.createdAt)}</div>

      {complaint.status !== "Resolved" && (
        <div className="flex gap-2">
          {complaint.status === "New" && (
            <button onClick={() => onStatusChange(complaint.id, "In Progress")}
              className="flex-1 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-semibold hover:bg-amber-100 transition-colors">
              Start Work
            </button>
          )}
          {complaint.status === "In Progress" && (
            <button onClick={() => onStatusChange(complaint.id, "Resolved")}
              className="flex-1 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-semibold hover:bg-emerald-100 transition-colors">
              Mark Resolved
            </button>
          )}
        </div>
      )}
      {complaint.status === "Resolved" && complaint.resolvedAt && (
        <div className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <CheckCircle2 size={11} /> Resolved on {formatDate(complaint.resolvedAt)}
        </div>
      )}
    </div>
  );
}

export default function ComplaintsPage() {
  const [localComplaints, setLocalComplaints] = useState(complaints);
  const [showAdd, setShowAdd] = useState(false);
  const [catFilter, setCatFilter] = useState("All");

  const changeStatus = (id: string, status: Complaint["status"]) =>
    setLocalComplaints(prev => prev.map(c => c.id === id ? { ...c, status, resolvedAt: status === "Resolved" ? new Date().toISOString().split("T")[0] : c.resolvedAt } : c));

  const categories = ["All","Electricity","Water","Cleaning","Food","Internet","Maintenance","Security","Other"];
  const filtered = catFilter === "All" ? localComplaints : localComplaints.filter(c => c.category === catFilter);

  const newComplaints = filtered.filter(c => c.status === "New");
  const inProgress = filtered.filter(c => c.status === "In Progress");
  const resolved = filtered.filter(c => c.status === "Resolved");

  return (
    <AppLayout title="Complaints">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total Complaints" value={complaints.length} icon={MessageSquare} iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" />
          <StatCard title="New" value={complaints.filter(c => c.status === "New").length} icon={AlertCircle} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-950" />
          <StatCard title="In Progress" value={complaints.filter(c => c.status === "In Progress").length} icon={Clock} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" />
          <StatCard title="Resolved" value={complaints.filter(c => c.status === "Resolved").length} icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button key={c} onClick={() => setCatFilter(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${catFilter === c ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
                {c}
              </button>
            ))}
          </div>
          <button onClick={() => setShowAdd(true)} className="btn-primary"><Plus size={14} /> Add Complaint</button>
        </div>

        {/* Kanban */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[
            { title: "New", items: newComplaints, color: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800", icon: AlertCircle, iconColor: "text-red-600" },
            { title: "In Progress", items: inProgress, color: "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800", icon: Clock, iconColor: "text-amber-600" },
            { title: "Resolved", items: resolved, color: "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800", icon: CheckCircle2, iconColor: "text-emerald-600" },
          ].map(col => (
            <div key={col.title} className={`flex-1 min-w-[280px] max-w-sm rounded-2xl border p-4 ${col.color}`}>
              <div className="flex items-center gap-2 mb-4">
                <col.icon size={16} className={col.iconColor} />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{col.title}</h3>
                <span className="ml-auto bg-white dark:bg-slate-900 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-300">
                  {col.items.length}
                </span>
              </div>
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {col.items.map(c => (
                  <ComplaintCard key={c.id} complaint={c} onStatusChange={changeStatus} />
                ))}
                {col.items.length === 0 && (
                  <div className="text-center py-10 text-slate-400">
                    <MessageSquare size={28} className="mx-auto mb-2 opacity-30" />
                    <p className="text-xs">No complaints here</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="New Complaint" size="md">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Student Name</label>
            <input className="input-field" placeholder="Search student..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Category</label>
              <select className="input-field">
                {["Electricity","Water","Cleaning","Food","Internet","Maintenance","Security","Other"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Priority</label>
              <select className="input-field">
                {["Low","Medium","High","Critical"].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Description</label>
            <textarea className="input-field" rows={3} placeholder="Describe the issue in detail..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="btn-primary flex-1 justify-center bg-emerald-600 hover:bg-emerald-700"><Check size={14} /> Submit</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
