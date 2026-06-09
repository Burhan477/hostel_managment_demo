"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import { rooms, students, stats } from "@/lib/mockData";
import { formatCurrency, getStatusColor } from "@/lib/utils";
import { BedDouble, Search, Filter, Plus, Home, Users, CheckCircle2, AlertCircle, Zap, X, Droplets } from "lucide-react";
import type { Room } from "@/lib/types";

function RoomCard({ room, onClick }: { room: Room; onClick: () => void }) {
  const occupancyPct = Math.round((room.occupied / room.capacity) * 100);
  const statusColors: Record<string, string> = {
    Available: "border-emerald-200 dark:border-emerald-800",
    Full: "border-red-200 dark:border-red-800",
    Maintenance: "border-amber-200 dark:border-amber-800",
  };
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-900 rounded-2xl border-2 ${statusColors[room.status] || "border-slate-100 dark:border-slate-800"} p-4 hover:shadow-card-hover transition-all duration-200 cursor-pointer group`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-white">Room {room.number}</span>
            {room.isAC && <span className="badge bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-xs"><Zap size={10} className="inline mr-0.5" />AC</span>}
          </div>
          <div className="text-xs text-slate-500 mt-0.5">Floor {room.floor} · {room.type} · {room.gender}</div>
        </div>
        <span className={getStatusColor(room.status)}>{room.status}</span>
      </div>

      {/* Bed Visual */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {room.beds.map((bed, i) => (
          <div key={i}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-colors ${
              bed.isOccupied
                ? "bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300"
                : "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
            }`}
            title={bed.isOccupied ? `Bed ${bed.bedNumber} – Occupied` : `Bed ${bed.bedNumber} – Available`}
          >
            B{i + 1}
          </div>
        ))}
      </div>

      {/* Occupancy bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 mb-3">
        <div
          className={`h-1.5 rounded-full transition-all ${occupancyPct >= 100 ? "bg-red-500" : occupancyPct >= 75 ? "bg-amber-500" : "bg-emerald-500"}`}
          style={{ width: `${occupancyPct}%` }}
        />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{room.occupied}/{room.capacity} occupied</span>
        <span className="font-semibold text-slate-700 dark:text-slate-300">{formatCurrency(room.monthlyFee)}/mo</span>
      </div>
      {room.hasAttachedWashroom && (
        <div className="mt-2 text-xs text-blue-500 flex items-center gap-1">
          <Droplets size={10} /> Attached Washroom
        </div>
      )}
    </div>
  );
}

function RoomDetailModal({ room, isOpen, onClose }: { room: Room | null; isOpen: boolean; onClose: () => void }) {
  if (!room) return null;
  const roomStudents = students.filter(s => s.roomId === room.id);
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Room ${room.number} Details`} size="lg">
      <div className="p-6 space-y-5">
        {/* Room info */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Floor", value: `Floor ${room.floor}` },
            { label: "Type", value: room.type },
            { label: "Capacity", value: `${room.capacity} Beds` },
            { label: "Monthly Fee", value: formatCurrency(room.monthlyFee) },
            { label: "Air Conditioning", value: room.isAC ? "Yes" : "No" },
            { label: "Attached Washroom", value: room.hasAttachedWashroom ? "Yes" : "No" },
          ].map(i => (
            <div key={i.label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
              <p className="text-xs text-slate-500">{i.label}</p>
              <p className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">{i.value}</p>
            </div>
          ))}
        </div>

        {/* Bed Layout */}
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Bed Layout</p>
          <div className="flex gap-4 flex-wrap">
            {room.beds.map((bed, i) => (
              <div key={i}
                className={`w-28 h-28 rounded-2xl flex flex-col items-center justify-center gap-1 border-2 ${
                  bed.isOccupied
                    ? "bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800"
                    : "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800"
                }`}
              >
                <BedDouble size={24} className={bed.isOccupied ? "text-indigo-500" : "text-emerald-500"} />
                <span className="text-xs font-bold">{bed.bedNumber.split("-").pop()}</span>
                <span className={`text-xs font-medium ${bed.isOccupied ? "text-indigo-600 dark:text-indigo-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                  {bed.isOccupied ? "Occupied" : "Available"}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-indigo-500" />Occupied</div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-emerald-500" />Available</div>
          </div>
        </div>

        {/* Students in room */}
        {roomStudents.length > 0 && (
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Current Residents</p>
            <div className="space-y-2">
              {roomStudents.map(s => (
                <div key={s.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {s.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{s.name}</p>
                    <p className="text-xs text-slate-500 truncate">{s.course} · {s.bedNumber}</p>
                  </div>
                  <span className={getStatusColor(s.feeStatus)}>{s.feeStatus}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function RoomsPage() {
  const [search, setSearch] = useState("");
  const [floorFilter, setFloorFilter] = useState<number | "All">("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [acFilter, setAcFilter] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const floors = [1, 2, 3, 4];

  const filtered = useMemo(() => rooms.filter(r => {
    const matchSearch = !search || r.number.includes(search);
    const matchFloor  = floorFilter === "All" || r.floor === floorFilter;
    const matchGender = genderFilter === "All" || r.gender === genderFilter;
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchAC = acFilter === "All" || (acFilter === "AC" ? r.isAC : !r.isAC);
    return matchSearch && matchFloor && matchGender && matchStatus && matchAC;
  }), [search, floorFilter, genderFilter, statusFilter, acFilter]);

  const totalBeds = rooms.reduce((a, r) => a + r.capacity, 0);
  const occupiedBeds = rooms.reduce((a, r) => a + r.occupied, 0);

  return (
    <AppLayout title="Rooms & Beds">
      <div className="space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total Rooms" value={rooms.length} icon={Home} iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" />
          <StatCard title="Total Beds" value={totalBeds} icon={BedDouble} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950" />
          <StatCard title="Occupied Beds" value={occupiedBeds} icon={Users} iconColor="text-rose-600" iconBg="bg-rose-50 dark:bg-rose-950" subtitle={`${totalBeds - occupiedBeds} available`} />
          <StatCard title="Full Rooms" value={rooms.filter(r => r.status === "Full").length} icon={AlertCircle} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" />
        </div>

        {/* Floor Tabs (reference-style) */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="flex items-center border-b border-slate-100 dark:border-slate-800 px-4 gap-1 overflow-x-auto">
            {(["All", ...floors] as const).map(f => (
              <button
                key={f}
                onClick={() => setFloorFilter(f as number | "All")}
                className={`px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  floorFilter === f
                    ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {f === "All" ? "All Floors" : `Floor ${f}`}
                {f !== "All" && (
                  <span className={`ml-1.5 text-xs font-bold ${floorFilter === f ? "text-indigo-500" : "text-slate-400"}`}>
                    {rooms.filter(r => r.floor === f).length}
                  </span>
                )}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 py-2 flex-shrink-0">
              <button className="btn-primary py-1.5 text-xs"><Plus size={13} /> Add Room</button>
            </div>
          </div>

          <div className="p-4 flex flex-wrap gap-3 items-center border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5">
              <Search size={15} className="text-slate-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search room number..." className="bg-transparent text-sm outline-none w-36 text-slate-900 dark:text-white placeholder-slate-400" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {(["All","Male","Female"] as const).map(f => (
                <button key={f} onClick={() => setGenderFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${genderFilter === f ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                  {f}
                </button>
              ))}
              {(["All","Available","Full","Maintenance"] as const).map(f => (
                <button key={f} onClick={() => setStatusFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${statusFilter === f ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                  {f}
                </button>
              ))}
              {(["All","AC","Non-AC"] as const).map(f => (
                <button key={f} onClick={() => setAcFilter(f)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${acFilter === f ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Legend + room count */}
        <div className="flex items-center gap-5 text-xs text-slate-500">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {filtered.length} room{filtered.length !== 1 ? "s" : ""} shown
            {floorFilter !== "All" ? ` on Floor ${floorFilter}` : ""}
          </span>
          <div className="flex items-center gap-1.5"><div className="w-3.5 h-3.5 rounded-lg bg-indigo-400" /> Occupied</div>
          <div className="flex items-center gap-1.5"><div className="w-3.5 h-3.5 rounded-lg bg-emerald-400" /> Available</div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(room => (
            <RoomCard key={room.id} room={room} onClick={() => setSelectedRoom(room)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <Home size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-semibold">No rooms found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>

      <RoomDetailModal room={selectedRoom} isOpen={!!selectedRoom} onClose={() => setSelectedRoom(null)} />
    </AppLayout>
  );
}
