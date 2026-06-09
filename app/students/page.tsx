"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import Modal from "@/components/ui/Modal";
import Drawer from "@/components/ui/Drawer";
import ProgressBar from "@/components/ui/ProgressBar";
import { students, payments, attendance, complaints, visitors, rooms, stats } from "@/lib/mockData";
import { formatCurrency, formatDate, getStatusColor, getPriorityColor, getInitials } from "@/lib/utils";
import {
  Users, Search, Filter, Plus, Download, Upload, Eye, Edit, CreditCard,
  BedDouble, LogOut, Printer, X, ChevronLeft, ChevronRight,
  Check, Phone, Mail, MapPin, GraduationCap, Calendar, User,
  AlertCircle, Clock, FileText, Camera, CheckCircle2, XCircle,
  MessageSquare,
  UserCheck
} from "lucide-react";
import type { Student } from "@/lib/types";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

// ── Add Student Modal (6 steps) ──────────────────────────
const STEPS = [
  "Personal", "Academic", "Guardian", "Room", "Fees", "Documents"
];

function AddStudentModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "", studentId: "", dob: "", gender: "Male", mobile: "", email: "", address: "",
    college: "", course: "", semester: "", enrollmentNumber: "",
    fatherName: "", motherName: "", guardianName: "", guardianMobile: "", emergencyContact: "", guardianAddress: "",
    roomNumber: "", bedNumber: "", floor: "", roomType: "", isAC: false, checkInDate: "",
    admissionFee: "2000", securityDeposit: "10000", monthlyFee: "5000", foodCharges: "2000", otherCharges: "500", discount: "0",
    paymentMode: "Cash", transactionId: "", receiptNumber: "", nextDueDate: "",
    docs: [] as string[],
  });

  const totalFee = (Number(form.admissionFee) + Number(form.securityDeposit) + Number(form.monthlyFee) * 12 + Number(form.foodCharges) * 12 + Number(form.otherCharges)) - Number(form.discount);

  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  const StepIndicator = () => (
    <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex-shrink-0">
      <div className="flex items-center gap-1">
        {STEPS.map((s, i) => (
          <div key={i} className="flex items-center gap-1 flex-1">
            <div className={`flex flex-col items-center gap-1 flex-1 ${i > 0 ? "" : ""}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i < step ? "bg-indigo-600 text-white" : i === step ? "bg-indigo-600 text-white ring-4 ring-indigo-100 dark:ring-indigo-950" : "bg-slate-100 dark:bg-slate-800 text-slate-400"
              }`}>
                {i < step ? <Check size={13} /> : i + 1}
              </div>
              <span className={`text-xs whitespace-nowrap ${i === step ? "text-indigo-600 font-semibold" : "text-slate-400"}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-0.5 flex-1 mb-4 mx-1 rounded transition-colors ${i < step ? "bg-indigo-600" : "bg-slate-100 dark:bg-slate-800"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const Field = ({ label, type = "text", value, onChange, placeholder, required }: {
    label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean;
  }) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} className="input-field" />
    </div>
  );

  const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="input-field">
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  const content = [
    // Step 1 – Personal
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-center mb-2">
        <div className="w-20 h-20 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950 rounded-2xl flex flex-col items-center justify-center gap-1 border-2 border-dashed border-indigo-200 dark:border-indigo-800 cursor-pointer hover:border-indigo-400 transition-colors">
          <Camera size={20} className="text-indigo-400" />
          <span className="text-xs text-indigo-400 font-medium">Upload Photo</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Full Name" value={form.name} onChange={v => set("name", v)} placeholder="e.g. Aarav Sharma" required />
        <Field label="Student ID" value={form.studentId} onChange={v => set("studentId", v)} placeholder="e.g. STU1001" required />
        <Field label="Date of Birth" type="date" value={form.dob} onChange={v => set("dob", v)} />
        <Select label="Gender" value={form.gender} onChange={v => set("gender", v)} options={["Male", "Female", "Other"]} />
        <Field label="Mobile" value={form.mobile} onChange={v => set("mobile", v)} placeholder="+91 9876543210" required />
        <Field label="Email" type="email" value={form.email} onChange={v => set("email", v)} placeholder="student@email.com" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Address</label>
        <textarea value={form.address} onChange={e => set("address", e.target.value)} className="input-field" rows={2} placeholder="Full address..." />
      </div>
    </div>,

    // Step 2 – Academic
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Select label="College / Institution" value={form.college} onChange={v => set("college", v)}
            options={["Mumbai University","IIT Bombay","VJTI Mumbai","SPIT Mumbai","DJ Sanghvi","KJ Somaiya","NM College","Pune University","MIT Pune","COEP Pune","Gujarat University","Nirma University"]} />
        </div>
        <Select label="Course" value={form.course} onChange={v => set("course", v)}
          options={["B.Tech Computer Science","B.Tech Electronics","B.Tech Mechanical","BCA","MCA","B.Sc CS","B.Com","MBA","BBA","MBBS","B.Pharm"]} />
        <Select label="Semester" value={form.semester} onChange={v => set("semester", v)}
          options={["Semester 1","Semester 2","Semester 3","Semester 4","Semester 5","Semester 6","Semester 7","Semester 8"]} />
        <div className="col-span-2">
          <Field label="Enrollment Number" value={form.enrollmentNumber} onChange={v => set("enrollmentNumber", v)} placeholder="e.g. EN20210001" />
        </div>
      </div>
    </div>,

    // Step 3 – Guardian
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Father's Name" value={form.fatherName} onChange={v => set("fatherName", v)} placeholder="Father's full name" />
        <Field label="Mother's Name" value={form.motherName} onChange={v => set("motherName", v)} placeholder="Mother's full name" />
        <Field label="Guardian Name" value={form.guardianName} onChange={v => set("guardianName", v)} placeholder="Guardian's name" required />
        <Field label="Guardian Mobile" value={form.guardianMobile} onChange={v => set("guardianMobile", v)} placeholder="+91 9876543210" required />
        <Field label="Emergency Contact" value={form.emergencyContact} onChange={v => set("emergencyContact", v)} placeholder="+91 9876543210" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Guardian Address</label>
        <textarea value={form.guardianAddress} onChange={e => set("guardianAddress", e.target.value)} className="input-field" rows={2} placeholder="Guardian's address..." />
      </div>
    </div>,

    // Step 4 – Room Allocation
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Select label="Floor" value={form.floor} onChange={v => set("floor", v)} options={["Ground Floor","First Floor","Second Floor","Third Floor"]} />
        <Select label="Room Type" value={form.roomType} onChange={v => set("roomType", v)} options={["Single","Double","Triple","Quad"]} />
        <Select label="Room Number" value={form.roomNumber} onChange={v => set("roomNumber", v)}
          options={rooms.filter(r => r.status !== "Full").map(r => r.number).slice(0, 20)} />
        <Select label="Bed Number" value={form.bedNumber} onChange={v => set("bedNumber", v)}
          options={["B1","B2","B3","B4"]} />
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Air Conditioning</label>
          <div className="flex gap-3">
            {["AC", "Non-AC"].map(opt => (
              <button key={opt} onClick={() => set("isAC", opt === "AC")}
                className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors ${
                  (opt === "AC") === form.isAC
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                }`}>{opt}</button>
            ))}
          </div>
        </div>
        <Field label="Check-in Date" type="date" value={form.checkInDate} onChange={v => set("checkInDate", v)} />
      </div>
    </div>,

    // Step 5 – Fees
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Admission Fee (₹)" value={form.admissionFee} onChange={v => set("admissionFee", v)} type="number" />
        <Field label="Security Deposit (₹)" value={form.securityDeposit} onChange={v => set("securityDeposit", v)} type="number" />
        <Field label="Monthly Hostel Fee (₹)" value={form.monthlyFee} onChange={v => set("monthlyFee", v)} type="number" />
        <Field label="Monthly Food Charges (₹)" value={form.foodCharges} onChange={v => set("foodCharges", v)} type="number" />
        <Field label="Other Charges (₹)" value={form.otherCharges} onChange={v => set("otherCharges", v)} type="number" />
        <Field label="Discount (₹)" value={form.discount} onChange={v => set("discount", v)} type="number" />
      </div>
      {/* Payment Summary Card */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50 rounded-2xl p-4 border border-indigo-100 dark:border-indigo-900">
        <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200 mb-3">Payment Summary</p>
        <div className="space-y-2 text-sm">
          {[
            ["Annual Hostel Fee", formatCurrency(Number(form.monthlyFee) * 12)],
            ["Security Deposit", formatCurrency(Number(form.securityDeposit))],
            ["Annual Food Charges", formatCurrency(Number(form.foodCharges) * 12)],
            ["Admission Fee", formatCurrency(Number(form.admissionFee))],
            ["Discount", `- ${formatCurrency(Number(form.discount))}`],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">{k}</span>
              <span className="font-semibold text-slate-900 dark:text-white">{v}</span>
            </div>
          ))}
          <div className="border-t border-indigo-200 dark:border-indigo-800 pt-2 mt-2 flex justify-between">
            <span className="font-bold text-indigo-900 dark:text-indigo-200">Total Amount</span>
            <span className="font-extrabold text-indigo-700 dark:text-indigo-300 text-base">{formatCurrency(totalFee)}</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Select label="Payment Mode" value={form.paymentMode} onChange={v => set("paymentMode", v)} options={["Cash","UPI","Bank Transfer","Card"]} />
        <Field label="Transaction ID" value={form.transactionId} onChange={v => set("transactionId", v)} placeholder="Optional" />
        <Field label="Receipt Number" value={form.receiptNumber} onChange={v => set("receiptNumber", v)} placeholder="REC-001" />
        <Field label="Next Due Date" type="date" value={form.nextDueDate} onChange={v => set("nextDueDate", v)} />
      </div>
    </div>,

    // Step 6 – Documents
    <div className="p-6 space-y-4">
      <p className="text-sm text-slate-600 dark:text-slate-400">Upload student documents. Supported formats: PDF, JPG, PNG</p>
      <div className="grid grid-cols-2 gap-3">
        {["Student Photo","Aadhaar Card","College ID Card","Parent ID","Admission Letter"].map((doc, i) => (
          <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 cursor-pointer group transition-colors">
            <div className="w-9 h-9 bg-slate-100 dark:bg-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors">
              <FileText size={16} className="text-slate-400 group-hover:text-indigo-500" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc}</p>
              <p className="text-xs text-slate-400">Click to upload</p>
            </div>
            {i < 2 && <Check size={14} className="text-emerald-500 ml-auto flex-shrink-0" />}
          </div>
        ))}
      </div>
      <div className="bg-emerald-50 dark:bg-emerald-950 rounded-xl p-4 flex items-center gap-3">
        <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0" />
        <p className="text-sm text-emerald-700 dark:text-emerald-300">2 of 5 documents uploaded. You can upload remaining documents later.</p>
      </div>
    </div>,
  ];

  return (
    <Modal isOpen={isOpen} onClose={() => { onClose(); setStep(0); }} title="Add New Student" size="xl">
      <StepIndicator />
      <div className="overflow-y-auto" style={{ maxHeight: "calc(90vh - 200px)" }}>
        {content[step]}
      </div>
      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between flex-shrink-0">
        <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
          className="btn-secondary disabled:opacity-40 disabled:cursor-not-allowed">
          <ChevronLeft size={15} /> Previous
        </button>
        <span className="text-xs text-slate-500">Step {step + 1} of {STEPS.length}</span>
        {step < STEPS.length - 1 ? (
          <button onClick={() => setStep(s => s + 1)} className="btn-primary">
            Next <ChevronRight size={15} />
          </button>
        ) : (
          <button onClick={() => { onClose(); setStep(0); }} className="btn-primary bg-emerald-600 hover:bg-emerald-700">
            <Check size={15} /> Add Student
          </button>
        )}
      </div>
    </Modal>
  );
}

// ── Payment Modal ─────────────────────────────────────────
function PaymentModal({ student, isOpen, onClose }: { student: Student | null; isOpen: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const [mode, setMode] = useState("UPI");
  const newReceived = (student?.amountReceived || 0) + Number(amount || 0);
  const newPending = Math.max(0, (student?.totalFee || 0) - newReceived);

  if (!student) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Record Payment" size="md">
      <div className="p-6 space-y-4">
        {/* Student info */}
        <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <img
            src={`https://i.pravatar.cc/100?img=${(parseInt(student.id.replace("student-","")) % 70) + 1}`}
            alt={student.name}
            className="w-10 h-10 rounded-xl object-cover flex-shrink-0"
          />
          <div>
            <p className="font-semibold text-slate-900 dark:text-white text-sm">{student.name}</p>
            <p className="text-xs text-slate-500">{student.studentId} · Room {student.roomNumber}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Total Fee", value: formatCurrency(student.totalFee), color: "text-slate-900 dark:text-white" },
            { label: "Deposit", value: formatCurrency(student.depositAmount), color: "text-slate-900 dark:text-white" },
            { label: "Amount Received", value: formatCurrency(student.amountReceived), color: "text-emerald-600" },
            { label: "Pending Amount", value: formatCurrency(student.pendingAmount), color: "text-red-600" },
          ].map(s => (
            <div key={s.label} className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-0.5">{s.label}</p>
              <p className={`font-bold text-sm ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <ProgressBar value={student.amountReceived} max={student.totalFee} showLabel label="Paid so far" color={student.amountReceived / student.totalFee > 0.7 ? "bg-emerald-500" : "bg-amber-500"} />

        {/* Form */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Payment Amount (₹) *</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount" className="input-field text-lg font-semibold" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Payment Mode</label>
            <div className="grid grid-cols-4 gap-2">
              {["Cash","UPI","Card","Bank"].map(m => (
                <button key={m} onClick={() => setMode(m)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${
                    mode === m ? "bg-indigo-600 text-white border-indigo-600" : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}>{m}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Transaction ID</label>
              <input type="text" className="input-field" placeholder="Optional" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Receipt No</label>
              <input type="text" className="input-field" defaultValue={`REC${Date.now().toString().slice(-6)}`} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Remarks</label>
            <input type="text" className="input-field" placeholder="e.g. Monthly fee for June" />
          </div>
        </div>

        {/* Live Preview */}
        {Number(amount) > 0 && (
          <div className="bg-indigo-50 dark:bg-indigo-950/50 rounded-xl p-4 border border-indigo-100 dark:border-indigo-900 space-y-2 text-sm">
            <p className="font-semibold text-indigo-900 dark:text-indigo-200 text-xs uppercase tracking-wide">After This Payment</p>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Updated Received</span>
              <span className="font-bold text-emerald-600">{formatCurrency(newReceived)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Updated Pending</span>
              <span className="font-bold text-red-600">{formatCurrency(newPending)}</span>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
          <button onClick={onClose} className="btn-primary flex-1 justify-center bg-emerald-600 hover:bg-emerald-700">
            <Check size={15} /> Save Payment
          </button>
        </div>
        <button className="w-full btn-secondary justify-center text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800">
          <FileText size={14} /> Generate Receipt
        </button>
      </div>
    </Modal>
  );
}

// ── Student Drawer ────────────────────────────────────────
function StudentDrawer({ student, isOpen, onClose, onPay }: {
  student: Student | null; isOpen: boolean; onClose: () => void; onPay: (s: Student) => void;
}) {
  const [tab, setTab] = useState<"overview" | "financial" | "attendance" | "complaints" | "visitors">("overview");
  if (!student) return null;

  const studentPayments = payments.filter(p => p.studentId === student.id).slice(0, 5);
  const studentAttendance = attendance.filter(a => a.studentId === student.id);
  const presentCount = studentAttendance.filter(a => a.status === "Present").length;
  const studentComplaints = complaints.filter(c => c.studentId === student.id);
  const studentVisitors = visitors.filter(v => v.studentId === student.id).slice(0, 5);

  const tabs = ["overview", "financial", "attendance", "complaints", "visitors"] as const;

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Student Profile" width="max-w-2xl">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-start gap-4">
            <img
              src={`https://i.pravatar.cc/100?img=${(parseInt(student.id.replace("student-","")) % 70) + 1}`}
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover flex-shrink-0 ring-4 ring-indigo-50 dark:ring-indigo-950"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{student.name}</h2>
                <span className={getStatusColor(student.status)}>{student.status}</span>
                <span className={getStatusColor(student.feeStatus)}>{student.feeStatus}</span>
              </div>
              <p className="text-sm text-slate-500 mt-0.5">{student.studentId} · {student.college}</p>
              <p className="text-sm text-slate-500">{student.course} · {student.semester}</p>
            </div>
          </div>
          {/* Quick Info */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <BedDouble size={14} className="text-indigo-500" /> Room {student.roomNumber} / {student.bedNumber}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <Phone size={14} className="text-indigo-500" /> {student.mobile}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
              <Calendar size={14} className="text-indigo-500" /> {formatDate(student.joinDate)}
            </div>
          </div>
          {/* Actions */}
          <div className="flex gap-2 mt-4 flex-wrap">
            <button className="btn-secondary text-xs py-1.5 px-3"><Edit size={13} /> Edit</button>
            <button onClick={() => onPay(student)} className="btn-primary text-xs py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700"><CreditCard size={13} /> Record Payment</button>
            <button className="btn-secondary text-xs py-1.5 px-3"><BedDouble size={13} /> Transfer Room</button>
            <button className="btn-secondary text-xs py-1.5 px-3"><Printer size={13} /> Print ID</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 dark:border-slate-800 px-4 flex-shrink-0 overflow-x-auto">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium capitalize whitespace-nowrap transition-colors border-b-2 ${
                tab === t ? "border-indigo-600 text-indigo-600" : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}>{t}</button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {tab === "overview" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: User, label: "Gender", value: student.gender },
                  { icon: Calendar, label: "Date of Birth", value: formatDate(student.dob) },
                  { icon: GraduationCap, label: "Enrollment No.", value: student.enrollmentNumber },
                  { icon: Phone, label: "Guardian Mobile", value: student.guardianMobile },
                  { icon: User, label: "Father's Name", value: student.fatherName },
                  { icon: User, label: "Mother's Name", value: student.motherName },
                ].map(row => (
                  <div key={row.label} className="flex items-start gap-2">
                    <row.icon size={14} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-slate-500">{row.label}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{row.value}</p>
                    </div>
                  </div>
                ))}
                <div className="col-span-2 flex items-start gap-2">
                  <MapPin size={14} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Address</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{student.address}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === "financial" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Security Deposit", value: formatCurrency(student.depositAmount), color: "text-indigo-600", icon: "💰" },
                  { label: "Total Hostel Fee", value: formatCurrency(student.totalFee), color: "text-slate-900 dark:text-white", icon: "🏠" },
                  { label: "Amount Received", value: formatCurrency(student.amountReceived), color: "text-emerald-600", icon: "✅" },
                  { label: "Pending Amount", value: formatCurrency(student.pendingAmount), color: "text-red-600", icon: "⏳" },
                ].map(c => (
                  <div key={c.label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                    <p className="text-xs text-slate-500 mb-1">{c.label}</p>
                    <p className={`text-lg font-bold ${c.color}`}>{c.value}</p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-500 mb-1">Next Due Date</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{formatDate(student.nextDueDate)}</p>
              </div>
              <ProgressBar value={student.amountReceived} max={student.totalFee} showLabel label="Payment Progress" color="bg-indigo-600" height="h-3" />
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Payment History</h4>
              <div className="rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-800">
                    <tr><th className="table-th">Receipt</th><th className="table-th">Date</th><th className="table-th">Mode</th><th className="table-th">Amount</th><th className="table-th">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {studentPayments.length > 0 ? studentPayments.map(p => (
                      <tr key={p.id} className="bg-white dark:bg-slate-900">
                        <td className="table-td font-mono text-xs">{p.receiptNo}</td>
                        <td className="table-td">{formatDate(p.date)}</td>
                        <td className="table-td">{p.mode}</td>
                        <td className="table-td font-semibold text-emerald-600">{formatCurrency(p.amount)}</td>
                        <td className="table-td"><span className={getStatusColor(p.status === "Completed" ? "Paid" : "Partial")}>{p.status}</span></td>
                      </tr>
                    )) : (
                      <tr><td colSpan={5} className="table-td text-center text-slate-400">No payments found</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "attendance" && (
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Present", value: presentCount, color: "text-emerald-600" },
                  { label: "Absent", value: studentAttendance.filter(a => a.status === "Absent").length, color: "text-red-600" },
                  { label: "Leave", value: studentAttendance.filter(a => a.status === "Leave").length, color: "text-blue-600" },
                  { label: "Late", value: studentAttendance.filter(a => a.status === "Late").length, color: "text-amber-600" },
                ].map(s => (
                  <div key={s.label} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-3 text-center">
                    <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
              <ProgressBar value={presentCount} max={studentAttendance.length || 1} showLabel label="Attendance Rate" color="bg-emerald-500" height="h-3" />
            </div>
          )}

          {tab === "complaints" && (
            <div className="space-y-3">
              {studentComplaints.length > 0 ? studentComplaints.map(c => (
                <div key={c.id} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{c.description}</p>
                      <p className="text-xs text-slate-500 mt-1">{c.category} · {formatDate(c.createdAt)}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <span className={getStatusColor(c.status)}>{c.status}</span>
                      <span className={getPriorityColor(c.priority)}>{c.priority}</span>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-400">
                  <MessageSquare size={32} className="mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No complaints recorded</p>
                </div>
              )}
            </div>
          )}

          {tab === "visitors" && (
            <div className="space-y-3">
              {studentVisitors.length > 0 ? studentVisitors.map(v => (
                <div key={v.id} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{v.visitorName}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{v.relationship} · {v.phone}</p>
                      <p className="text-xs text-slate-500">{formatDate(v.date)} · In: {v.entryTime}{v.exitTime ? ` · Out: ${v.exitTime}` : ""}</p>
                    </div>
                    <span className={getStatusColor(v.status)}>{v.status}</span>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-slate-400">
                  <UserCheck size={32} className="mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No visitor logs</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}

// ── Main Page ─────────────────────────────────────────────
export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const [feeFilter, setFeeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showPay, setShowPay] = useState(false);
  const [payStudent, setPayStudent] = useState<Student | null>(null);
  const [page, setPage] = useState(1);
  const PER_PAGE = 15;

  const filtered = useMemo(() => {
    return students.filter(s => {
      const q = search.toLowerCase();
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.roomNumber.includes(q) || s.mobile.includes(q);
      const matchFee = feeFilter === "All" || s.feeStatus === feeFilter;
      const matchStatus = statusFilter === "All" || s.status === statusFilter;
      const matchCourse = courseFilter === "All" || s.course.includes(courseFilter);
      return matchSearch && matchFee && matchStatus && matchCourse;
    });
  }, [search, feeFilter, statusFilter, courseFilter]);

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const openDrawer = (s: Student) => { setSelectedStudent(s); setShowDrawer(true); };
  const openPay = (s: Student) => { setPayStudent(s); setShowPay(true); };

  return (
    <AppLayout title="Students">
      <div className="space-y-5">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={stats.totalStudents} icon={Users} iconColor="text-indigo-600" iconBg="bg-indigo-50 dark:bg-indigo-950" />
          <StatCard title="Active Students" value={stats.activeStudents} icon={CheckCircle2} iconColor="text-emerald-600" iconBg="bg-emerald-50 dark:bg-emerald-950" />
          <StatCard title="Fee Pending" value={students.filter(s => s.feeStatus !== "Paid").length} icon={AlertCircle} iconColor="text-amber-600" iconBg="bg-amber-50 dark:bg-amber-950" />
          <StatCard title="Available Beds" value={stats.availableBeds} icon={BedDouble} iconColor="text-purple-600" iconBg="bg-purple-50 dark:bg-purple-950" />
        </div>

        {/* Toolbar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            {/* Search */}
            <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5 flex-1 max-w-xs">
              <Search size={15} className="text-slate-400 flex-shrink-0" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search students, ID, room..." className="bg-transparent text-sm outline-none flex-1 text-slate-900 dark:text-white placeholder-slate-400" />
              {search && <button onClick={() => setSearch("")}><X size={14} className="text-slate-400" /></button>}
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <select value={feeFilter} onChange={e => { setFeeFilter(e.target.value); setPage(1); }}
                className="input-field w-auto text-xs py-2">
                {["All","Paid","Partial","Pending","Overdue"].map(o => <option key={o}>{o}</option>)}
              </select>
              <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
                className="input-field w-auto text-xs py-2">
                {["All","Active","Inactive","Checked Out"].map(o => <option key={o}>{o}</option>)}
              </select>
              <select value={courseFilter} onChange={e => { setCourseFilter(e.target.value); setPage(1); }}
                className="input-field w-auto text-xs py-2">
                <option value="All">All Courses</option>
                {["B.Tech","BCA","MCA","B.Sc","B.Com","MBA","MBBS"].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button className="btn-secondary"><Upload size={14} /> Import</button>
              <button className="btn-secondary"><Download size={14} /> Export</button>
              <button onClick={() => setShowAdd(true)} className="btn-primary"><Plus size={15} /> Add Student</button>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-3 text-xs text-slate-500">
            <span>{filtered.length} students found</span>
            {(search || feeFilter !== "All" || statusFilter !== "All") && (
              <button onClick={() => { setSearch(""); setFeeFilter("All"); setStatusFilter("All"); setCourseFilter("All"); }}
                className="text-indigo-600 hover:underline">Clear filters</button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <tr>
                  <th className="table-th">Student</th>
                  <th className="table-th hidden md:table-cell">College / Course</th>
                  <th className="table-th">Room</th>
                  <th className="table-th hidden lg:table-cell">Contact</th>
                  <th className="table-th">Fee Info</th>
                  <th className="table-th hidden xl:table-cell">Next Due</th>
                  <th className="table-th">Status</th>
                  <th className="table-th text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map(s => (
                  <tr key={s.id} className="table-row cursor-pointer" onClick={() => openDrawer(s)}>
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://i.pravatar.cc/100?img=${(parseInt(s.id.replace("student-","")) % 70) + 1}`}
                          alt={s.name}
                          className="w-9 h-9 rounded-xl object-cover flex-shrink-0 ring-2 ring-slate-100 dark:ring-slate-800"
                        />
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white text-sm">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.studentId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="table-td hidden md:table-cell">
                      <p className="text-sm text-slate-700 dark:text-slate-300 max-w-[160px] truncate">{s.college}</p>
                      <p className="text-xs text-slate-500 truncate max-w-[160px]">{s.course}</p>
                    </td>
                    <td className="table-td">
                      <p className="font-semibold text-sm">{s.roomNumber}</p>
                      <p className="text-xs text-slate-500">{s.bedNumber}</p>
                    </td>
                    <td className="table-td hidden lg:table-cell">
                      <p className="text-xs">{s.mobile}</p>
                      <p className="text-xs text-slate-500">{s.guardianMobile}</p>
                    </td>
                    <td className="table-td" onClick={e => e.stopPropagation()}>
                      <div className="space-y-1">
                        <span className={getStatusColor(s.feeStatus)}>{s.feeStatus}</span>
                        <div className="text-xs text-slate-500">{formatCurrency(s.pendingAmount)} due</div>
                      </div>
                    </td>
                    <td className="table-td hidden xl:table-cell text-xs">{formatDate(s.nextDueDate)}</td>
                    <td className="table-td">
                      <span className={getStatusColor(s.status)}>{s.status}</span>
                    </td>
                    <td className="table-td text-right" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openDrawer(s)}
                          className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-950 text-slate-400 hover:text-indigo-600 transition-colors" title="View">
                          <Eye size={14} />
                        </button>
                        <button onClick={() => openPay(s)}
                          className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-400 hover:text-emerald-600 transition-colors" title="Payment">
                          <CreditCard size={14} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors" title="Edit">
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/30">
            <span className="text-xs text-slate-500">
              Showing {Math.min((page - 1) * PER_PAGE + 1, filtered.length)}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 text-slate-600 dark:text-slate-300">
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pg = page <= 3 ? i + 1 : page + i - 2;
                if (pg < 1 || pg > totalPages) return null;
                return (
                  <button key={pg} onClick={() => setPage(pg)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${pg === page ? "bg-indigo-600 text-white" : "hover:bg-white dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"}`}>
                    {pg}
                  </button>
                );
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 text-slate-600 dark:text-slate-300">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AddStudentModal isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <StudentDrawer student={selectedStudent} isOpen={showDrawer} onClose={() => setShowDrawer(false)} onPay={s => { setPayStudent(s); setShowPay(true); }} />
      <PaymentModal student={payStudent} isOpen={showPay} onClose={() => setShowPay(false)} />
    </AppLayout>
  );
}
