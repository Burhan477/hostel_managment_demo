"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import Modal from "@/components/ui/Modal";
import { notices } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";
import { Bell, Pin, Plus, Check, Search, AlertTriangle, BookOpen, Home, Wrench, Calendar, Info } from "lucide-react";
import type { NoticeCategory } from "@/lib/types";

const categoryConfig: Record<NoticeCategory, { icon: React.ElementType; color: string; bg: string }> = {
  Academic: { icon: BookOpen, color: "text-indigo-600 dark:text-indigo-400", bg: "bg-indigo-50 dark:bg-indigo-950" },
  "Hostel Rules": { icon: Home, color: "text-purple-600 dark:text-purple-400", bg: "bg-purple-50 dark:bg-purple-950" },
  Holiday: { icon: Calendar, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950" },
  Maintenance: { icon: Wrench, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-950" },
  Emergency: { icon: AlertTriangle, color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-950" },
  General: { icon: Info, color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-950" },
};

function NoticeCard({ notice }: { notice: typeof notices[0] }) {
  const config = categoryConfig[notice.category] || categoryConfig.General;
  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border shadow-card hover:shadow-card-hover transition-all p-5 ${notice.isPinned ? "border-indigo-200 dark:border-indigo-800 ring-1 ring-indigo-100 dark:ring-indigo-900" : "border-slate-100 dark:border-slate-800"}`}>
      {notice.isPinned && (
        <div className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 text-xs font-semibold mb-2">
          <Pin size={11} className="fill-indigo-600 dark:fill-indigo-400" /> Pinned
        </div>
      )}
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 ${config.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
          <config.icon size={18} className={config.color} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">{notice.title}</h3>
            <span className={`badge text-xs flex-shrink-0 ${config.bg} ${config.color}`}>{notice.category}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{notice.content}</p>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Posted by <span className="font-medium text-slate-600 dark:text-slate-300">{notice.createdBy}</span></span>
            <span>{formatDate(notice.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NoticesPage() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<NoticeCategory | "All">("All");
  const [showAdd, setShowAdd] = useState(false);

  const categories: Array<NoticeCategory | "All"> = ["All","Academic","Hostel Rules","Holiday","Maintenance","Emergency","General"];

  const filtered = notices.filter(n => {
    const q = search.toLowerCase();
    const matchSearch = !q || n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
    const matchCat = catFilter === "All" || n.category === catFilter;
    return matchSearch && matchCat;
  });

  const pinned = filtered.filter(n => n.isPinned);
  const unpinned = filtered.filter(n => !n.isPinned);

  return (
    <AppLayout title="Notice Board">
      <div className="space-y-5">
        {/* Toolbar */}
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 flex-1 max-w-xs">
            <Search size={15} className="text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search notices..." className="bg-transparent text-sm outline-none flex-1 text-slate-900 dark:text-white placeholder-slate-400" />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => {
              const conf = c !== "All" ? categoryConfig[c] : null;
              return (
                <button key={c} onClick={() => setCatFilter(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${catFilter === c ? "bg-indigo-600 text-white" : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}>
                  {c}
                </button>
              );
            })}
          </div>
          <button onClick={() => setShowAdd(true)} className="btn-primary ml-auto"><Plus size={14} /> Post Notice</button>
        </div>

        {/* Pinned Notices */}
        {pinned.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Pin size={12} className="fill-slate-400" /> Pinned Notices
            </h3>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {pinned.map(n => <NoticeCard key={n.id} notice={n} />)}
            </div>
          </div>
        )}

        {/* All Notices */}
        {unpinned.length > 0 && (
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">All Notices</h3>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {unpinned.map(n => <NoticeCard key={n.id} notice={n} />)}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <Bell size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-semibold">No notices found</p>
          </div>
        )}
      </div>

      {/* Add Notice Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Post New Notice" size="md">
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Notice Title *</label>
            <input className="input-field" placeholder="Enter notice title..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Category</label>
              <select className="input-field">
                {["Academic","Hostel Rules","Holiday","Maintenance","Emergency","General"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Expires On</label>
              <input type="date" className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Content *</label>
            <textarea className="input-field" rows={4} placeholder="Notice content..." />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="pin" className="rounded" />
            <label htmlFor="pin" className="text-sm text-slate-700 dark:text-slate-300">Pin this notice</label>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setShowAdd(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
            <button onClick={() => setShowAdd(false)} className="btn-primary flex-1 justify-center"><Check size={14} /> Post Notice</button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
