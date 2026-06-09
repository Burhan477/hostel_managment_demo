"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import { leaves } from "@/lib/mockData";
import { formatDate, getStatusColor, getInitials } from "@/lib/utils";
import { Calendar, Clock, Check, X, Plus, Search, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import type { Leave } from "@/lib/types";

function LeaveCard({ leave, onApprove, onReject }: { leave: Leave; onApprove: () => void; onReject: () => void }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4 shadow-card hover:shadow-card-hover transition-all">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={`https://i.pravatar.cc/100?img=${(parseInt(leave.id.replace("leave-","")) % 70) + 1}`}
          alt={leave.studentName}
          className="w-9 h-9 rounded-xl object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-slate-900 dark:text-white truncate">{leave.studentName}</p>
          <p className="text-xs text-slate-500">Room {leave.roomNumber}</p>
        </div>
        <span className={getStatusColor(leave.status)}>{leave.status}</span>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 mb-3">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mb-1">
          <Calendar size={12} />
          <span>{formatDate(leave.fromDate)} → {formatDate(leave.toDate)}</span>
        </div>
        <p className="text-xs text-slate-500 mt-1.5">{leave.reason}</p>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Applied: {formatDate(leave.appliedAt)}</span>
        {leave.status === "Pending" && (
          <div className="flex gap-2">
            <button onClick={onReject} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 hover:bg-red-100 transition-colors">
              <X size={11} /> Reject
            </button>
            <button onClick={onApprove} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 transition-colors">
              <Check size={11} /> Approve
            </button>
          </div>
        )}
        {leave.status !== "Pending" && leave.approvedBy && (
          <span>By: {leave.approvedBy}</span>
        )}
      </div>
    </div>
  );
}

export default function LeavesPage() {
  const [localLeaves, setLocalLeaves] = useState(leaves);
  const [showAdd, setShowAdd] = useState(false);

  const pending = localLeaves.filter(l => l.status === "Pending");
  const approved = localLeaves.filter(l => l.status === "Approved");
  const rejected = localLeaves.filter(l => l.status === "Rejected");

  const approve = (id: string) => setLocalLeaves(prev => prev.map(l => l.id === id ? { ...l, status: "Approved" as const, approvedBy: "Admin" } : l));
  const reject = (id: string) => setLocalLeaves(prev => prev.map(l => l.id === id ? { ...l, status: "Rejected" as const, approvedBy: "Admin" } : l));

  const columns = [
    { title: "Pending", items: pending, color: "bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800", icon: Clock, iconColor: "text-amber-600" },
    { title: "Approved", items: approved, color: "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800", icon: CheckCircle2, iconColor: "text-emerald-600" },
    { title: "Rejected", items: rejected, color: "bg-red-50 dark:bg-red-950/50 border-red-200 dark:border-red-800", icon: XCircle, iconColor: "text-red-600" },
  ];

  return (
    <AppLayout title="Leave Management">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard title="Pending" value={pending.length} icon={Clock} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" />
          <StatCard title="Approved" value={approved.length} icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" />
          <StatCard title="Rejected" value={rejected.length} icon={XCircle} iconColor="text-red-600" iconBg="bg-red-50 dark:bg-red-950" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">Manage student leave requests with approval workflow</p>
          <button onClick={() => setShowAdd(true)} className="btn-primary"><Plus size={14} /> New Leave Request</button>
        </div>

        {/* Kanban */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map(col => (
            <div key={col.title} className={`flex-1 min-w-[280px] max-w-sm rounded-2xl border p-4 ${col.color}`}>
              <div className="flex items-center gap-2 mb-4">
                <col.icon size={16} className={col.iconColor} />
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{col.title}</h3>
                <span className="ml-auto bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {col.items.length}
                </span>
              </div>
              <div className="space-y-3">
                {col.items.map(leave => (
                  <LeaveCard
                    key={leave.id}
                    leave={leave}
                    onApprove={() => approve(leave.id)}
                    onReject={() => reject(leave.id)}
                  />
                ))}
                {col.items.length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    <Calendar size={28} className="mx-auto mb-2 opacity-30" />
                    <p className="text-xs">No leave requests</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Leave Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="New Leave Request" size="md">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Student Name</label>
            <input className="input-field" placeholder="Search student..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">From Date</label>
              <input type="date" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">To Date</label>
              <input type="date" className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Reason</label>
            <textarea className="input-field" rows={3} placeholder="Reason for leave..." />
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
