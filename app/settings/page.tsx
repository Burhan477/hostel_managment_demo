"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Building2, BedDouble, CreditCard, Bell, User, Palette, Mail, Save, Check } from "lucide-react";

type Section = "hostel" | "rooms" | "fees" | "payments" | "notifications" | "profile" | "appearance" | "email";

const sections: Array<{ key: Section; label: string; icon: React.ElementType }> = [
  { key: "hostel", label: "Hostel Information", icon: Building2 },
  { key: "rooms", label: "Room Configuration", icon: BedDouble },
  { key: "fees", label: "Fee Structure", icon: CreditCard },
  { key: "payments", label: "Payment Settings", icon: CreditCard },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "profile", label: "Admin Profile", icon: User },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "email", label: "Email Templates", icon: Mail },
];

function Field({ label, value, type = "text", placeholder }: { label: string; value?: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{label}</label>
      <input type={type} defaultValue={value} placeholder={placeholder} className="input-field" />
    </div>
  );
}

export default function SettingsPage() {
  const [active, setActive] = useState<Section>("hostel");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const content: Record<Section, React.ReactNode> = {
    hostel: (
      <div className="space-y-4">
        <h2 className="section-title">Hostel Information</h2>
        <p className="text-sm text-slate-500">Basic details about your hostel facility</p>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Hostel Name" value="Sunrise Student Hostel" />
          <Field label="Registration Number" value="HST-2021-MH-001" />
          <Field label="Owner Name" value="Mr. Suresh Patel" />
          <Field label="Contact Number" value="+91 98765 43210" />
          <div className="col-span-2">
            <Field label="Address" value="123 Sunrise Road, Andheri East, Mumbai – 400069" />
          </div>
          <Field label="City" value="Mumbai" />
          <Field label="State" value="Maharashtra" />
          <Field label="PIN Code" value="400069" />
          <Field label="Email" value="info@sunrisehostel.com" type="email" />
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">About / Description</label>
            <textarea defaultValue="Sunrise Student Hostel is a premium hostel for students..." className="input-field" rows={3} />
          </div>
        </div>
      </div>
    ),
    rooms: (
      <div className="space-y-4">
        <h2 className="section-title">Room Configuration</h2>
        <p className="text-sm text-slate-500">Configure room types and default settings</p>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Total Floors" value="4" type="number" />
          <Field label="Total Rooms" value="120" type="number" />
          <Field label="Total Beds" value="480" type="number" />
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Default Gender Allocation</label>
            <select className="input-field">
              <option>Boys: Floors 1-2, Girls: Floors 3-4</option>
              <option>Boys: All Floors</option>
              <option>Girls: All Floors</option>
            </select>
          </div>
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-4">Room Types</h3>
        <div className="rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="table-th">Type</th>
                <th className="table-th">Capacity</th>
                <th className="table-th">Standard Fee (₹/mo)</th>
                <th className="table-th">AC Fee (₹/mo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[["Single", "1", "6,000", "9,000"], ["Double", "2", "5,000", "8,000"], ["Triple", "3", "4,500", "7,000"], ["Quad", "4", "4,000", "6,500"]].map(([t, c, sf, af]) => (
                <tr key={t} className="bg-white dark:bg-slate-900">
                  <td className="table-td font-semibold">{t}</td>
                  <td className="table-td">{c} beds</td>
                  <td className="table-td">₹{sf}</td>
                  <td className="table-td">₹{af}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
    fees: (
      <div className="space-y-4">
        <h2 className="section-title">Fee Structure</h2>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Admission Fee (₹)" value="2000" type="number" />
          <Field label="Security Deposit (₹)" value="10000" type="number" />
          <Field label="Monthly Hostel Fee (₹)" value="5000" type="number" />
          <Field label="Food Charges (₹/month)" value="2000" type="number" />
          <Field label="Late Fee per Month (₹)" value="500" type="number" />
          <Field label="Fee Due Day (each month)" value="15" type="number" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Late Fee Policy</label>
          <select className="input-field">
            <option>Fixed fine after due date</option>
            <option>Percentage on pending</option>
            <option>No late fee</option>
          </select>
        </div>
      </div>
    ),
    payments: (
      <div className="space-y-4">
        <h2 className="section-title">Payment Settings</h2>
        <div className="space-y-4">
          {["Cash", "UPI", "Bank Transfer", "Card"].map(m => (
            <div key={m} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{m}</p>
                <p className="text-xs text-slate-500">Accept {m} payments</p>
              </div>
              <div className="w-11 h-6 bg-indigo-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1" />
              </div>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <Field label="UPI ID" value="sunrise.hostel@paytm" />
            <Field label="Bank Account Number" value="XXXX XXXX XXXX 4521" />
            <Field label="IFSC Code" value="SBIN0001234" />
            <Field label="Account Holder Name" value="Sunrise Student Hostel" />
          </div>
        </div>
      </div>
    ),
    notifications: (
      <div className="space-y-4">
        <h2 className="section-title">Notification Preferences</h2>
        {[
          { label: "Fee Due Reminder", desc: "Send reminder 3 days before due date", on: true },
          { label: "Overdue Fee Alert", desc: "Alert when fee is overdue by 7+ days", on: true },
          { label: "New Visitor Entry", desc: "Notify on each visitor log", on: false },
          { label: "Leave Requests", desc: "Notify when student applies for leave", on: true },
          { label: "Complaint Submitted", desc: "Alert on new complaint", on: true },
          { label: "Monthly Report", desc: "Send monthly summary on 1st of each month", on: true },
        ].map(n => (
          <div key={n.label} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{n.label}</p>
              <p className="text-xs text-slate-500">{n.desc}</p>
            </div>
            <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${n.on ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-700"}`}>
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${n.on ? "right-1" : "left-1"}`} />
            </div>
          </div>
        ))}
      </div>
    ),
    profile: (
      <div className="space-y-4">
        <h2 className="section-title">Admin Profile</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">A</div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">Admin User</p>
            <p className="text-sm text-slate-500">Hostel Administrator</p>
            <button className="text-xs text-indigo-600 hover:underline mt-0.5">Change Photo</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Full Name" value="Admin User" />
          <Field label="Email" value="admin@sunrise.com" type="email" />
          <Field label="Phone" value="+91 98765 43210" />
          <Field label="Role" value="Administrator" />
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Current Password</label>
            <input type="password" className="input-field" placeholder="Enter current password" />
          </div>
          <Field label="New Password" type="password" placeholder="Enter new password" />
          <Field label="Confirm Password" type="password" placeholder="Confirm new password" />
        </div>
      </div>
    ),
    appearance: (
      <div className="space-y-5">
        <h2 className="section-title">Appearance</h2>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Theme</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Light", preview: "bg-white border-slate-200" },
              { label: "Dark", preview: "bg-slate-900 border-slate-700" },
              { label: "System", preview: "bg-gradient-to-r from-white to-slate-900 border-slate-300" },
            ].map(t => (
              <div key={t.label} className={`rounded-2xl border-2 p-4 cursor-pointer ${t.label === "Light" ? "border-indigo-500" : "border-slate-200 dark:border-slate-700"}`}>
                <div className={`w-full h-12 rounded-xl mb-2 border ${t.preview}`} />
                <p className="text-xs font-semibold text-center text-slate-700 dark:text-slate-300">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Accent Color</p>
          <div className="flex gap-3">
            {["#6366f1","#8b5cf6","#ec4899","#06b6d4","#10b981","#f59e0b"].map(c => (
              <div key={c} className={`w-8 h-8 rounded-full cursor-pointer border-2 ${c === "#6366f1" ? "border-slate-900 dark:border-white scale-110" : "border-transparent"}`} style={{ background: c }} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Font Size</p>
          <select className="input-field w-auto">
            <option>Default (14px)</option>
            <option>Small (12px)</option>
            <option>Large (16px)</option>
          </select>
        </div>
      </div>
    ),
    email: (
      <div className="space-y-4">
        <h2 className="section-title">Email Templates</h2>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Select Template</label>
          <select className="input-field w-auto">
            <option>Fee Due Reminder</option>
            <option>Payment Confirmation</option>
            <option>Welcome Letter</option>
            <option>Leave Approval</option>
            <option>Complaint Resolution</option>
          </select>
        </div>
        <Field label="Subject" value="Hostel Fee Due – {STUDENT_NAME}" />
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Body</label>
          <textarea className="input-field" rows={8}
            defaultValue={`Dear {STUDENT_NAME},\n\nThis is a reminder that your hostel fee of ₹{AMOUNT} is due on {DUE_DATE}.\n\nPlease make the payment at the hostel office or via UPI to avoid late charges.\n\nBest regards,\nSunrise Student Hostel`}
          />
        </div>
        <p className="text-xs text-slate-500">Variables: {"{STUDENT_NAME}"}, {"{AMOUNT}"}, {"{DUE_DATE}"}, {"{HOSTEL_NAME}"}, {"{WARDEN_NAME}"}</p>
      </div>
    ),
  };

  return (
    <AppLayout title="Settings">
      <div className="flex gap-5">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-2 sticky top-20">
            {sections.map(s => (
              <button key={s.key} onClick={() => setActive(s.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 ${active === s.key ? "bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300" : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                <s.icon size={16} className={active === s.key ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400"} />
                <span className="text-xs">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
          {content[active]}
          <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <p className="text-xs text-slate-500">Changes will apply immediately after saving</p>
            <button onClick={handleSave}
              className={`btn-primary transition-colors ${saved ? "bg-emerald-600 hover:bg-emerald-700" : ""}`}>
              {saved ? <><Check size={15} /> Saved!</> : <><Save size={15} /> Save Changes</>}
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
