"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Building2, Users, BedDouble, ClipboardCheck, CreditCard, Calendar,
  UserCheck, MessageSquare, Bell, BarChart3, ArrowRight, Check,
  Star, ChevronRight, Moon, Sun, Menu, X,
  Shield, Zap, TrendingUp, Clock, Smartphone, FileText
} from "lucide-react";

function CountUp({ end, duration = 2000, prefix = "", suffix = "" }: { end: number; duration?: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = end / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const features = [
  { icon: Users, title: "Student Management", desc: "Complete student profiles, admissions, room allocation and checkout in one place.", color: "from-blue-500 to-indigo-600" },
  { icon: BedDouble, title: "Room & Bed Allocation", desc: "Visual room maps, bed assignment and real-time occupancy tracking.", color: "from-violet-500 to-purple-600" },
  { icon: ClipboardCheck, title: "Attendance Tracking", desc: "Daily attendance with present/absent/leave/late status and monthly reports.", color: "from-emerald-500 to-teal-600" },
  { icon: CreditCard, title: "Fee & Deposit Management", desc: "Collect fees, track deposits, generate receipts and send payment reminders.", color: "from-amber-500 to-orange-600" },
  { icon: Calendar, title: "Leave Management", desc: "Student leave requests with approval workflow and leave history.", color: "from-pink-500 to-rose-600" },
  { icon: UserCheck, title: "Visitor Register", desc: "Digital visitor log with entry/exit tracking and student notification.", color: "from-cyan-500 to-blue-600" },
  { icon: MessageSquare, title: "Complaint Tracking", desc: "Raise, track and resolve complaints with priority and category management.", color: "from-red-500 to-pink-600" },
  { icon: Bell, title: "Notice Board", desc: "Post announcements, rules, holidays and emergency notices instantly.", color: "from-indigo-500 to-purple-600" },
  { icon: BarChart3, title: "Reports & Analytics", desc: "Revenue trends, occupancy charts and comprehensive hostel analytics.", color: "from-teal-500 to-emerald-600" },
  { icon: Shield, title: "Security Management", desc: "Gate management, visitor verification and campus security logs.", color: "from-slate-500 to-gray-600" },
  { icon: Zap, title: "Payment Tracking", desc: "Multi-mode payment support – Cash, UPI, Card, Bank Transfer.", color: "from-yellow-500 to-amber-600" },
  { icon: Smartphone, title: "Mobile Responsive", desc: "Access the dashboard from any device – desktop, tablet or mobile.", color: "from-purple-500 to-indigo-600" },
];

const benefits = [
  "Paperless Administration", "Faster Admissions", "Easy Room Allocation",
  "Smart Fee Collection", "Real-time Reports", "Better Student Experience",
  "Reduced Manual Work", "Modern Digital Management",
];

const testimonials = [
  { name: "Dr. Anjali Mehta", role: "Hostel Warden", org: "Mumbai University", rating: 5, text: "This system transformed how we manage our 400-student hostel. Fee collection is 3x faster and attendance is fully automated. Highly recommended for any hostel." },
  { name: "Mr. Rajesh Sharma", role: "College Administrator", org: "VJTI Mumbai", rating: 5, text: "The analytics dashboard gives us real-time insight into occupancy and revenue. We reduced pending fees by 60% in the first month of using this platform." },
  { name: "Prof. Sunita Rao", role: "Principal", org: "Sardar Patel College", rating: 5, text: "Our students and parents love the transparency. Room allocation, fee receipts and leave approvals are now fully digital. Excellent product!" },
  { name: "Mr. Vikram Patel", role: "Hostel Owner", org: "Sunrise PG Hostel", rating: 5, text: "I manage 120 rooms and 480 beds with ease using this platform. The visitor register and complaint management features are outstanding." },
];

export default function LandingPage() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* ── NAVBAR ─────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
              <Building2 size={15} className="text-white" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white text-sm">HostelOS</span>
              <span className="hidden sm:inline text-xs text-slate-400 ml-1.5 font-medium">Admin Suite</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 ml-4 text-sm">
            {["Features","Benefits","Pricing","Testimonials"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-medium">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link href="/dashboard" className="hidden sm:flex btn-primary">
              Explore Dashboard <ArrowRight size={15} />
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 dark:border-slate-800 px-4 py-3 space-y-2">
            {["Features","Benefits","Pricing","Testimonials"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block py-2 text-sm text-slate-600 dark:text-slate-300">{item}</a>
            ))}
            <Link href="/dashboard" className="btn-primary justify-center mt-2">Explore Dashboard</Link>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="hero-gradient pt-20 pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <Zap size={12} /> New: Analytics Dashboard now available
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Smart Student<br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Hostel Management</span>
              <br />System
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              Digitally manage students, room allocation, attendance, hostel fees, deposits, complaints, visitors, notices and hostel operations from one intelligent platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/dashboard" className="btn-primary text-base px-8 py-3.5 rounded-2xl justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
                Explore Dashboard <ArrowRight size={17} />
              </Link>
              <button className="btn-secondary text-base px-8 py-3.5 rounded-2xl justify-center">
                Request Demo
              </button>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative max-w-5xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              {/* Fake browser bar */}
              <div className="h-10 bg-slate-100 dark:bg-slate-800 flex items-center px-4 gap-2 border-b border-slate-200 dark:border-slate-700">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <div className="flex-1 mx-4 h-5 bg-white dark:bg-slate-700 rounded-md flex items-center px-3">
                  <span className="text-xs text-slate-400">sunrise-hostel.app/dashboard</span>
                </div>
              </div>
              {/* Dashboard mockup */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: "Total Students", val: "300", color: "bg-indigo-500" },
                    { label: "Occupied Beds", val: "456/480", color: "bg-emerald-500" },
                    { label: "Monthly Collection", val: "₹18.5L", color: "bg-amber-500" },
                    { label: "Today Attendance", val: "92%", color: "bg-purple-500" },
                  ].map(s => (
                    <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-100 dark:border-slate-800">
                      <div className={`w-7 h-7 ${s.color} rounded-lg mb-2`} />
                      <p className="text-xs text-slate-500">{s.label}</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{s.val}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">Monthly Revenue</p>
                    <div className="flex items-end gap-2 h-20">
                      {[60, 75, 85, 70, 90, 100].map((h, i) => (
                        <div key={i} className="flex-1 bg-indigo-100 dark:bg-indigo-950 rounded-t-lg overflow-hidden">
                          <div className="bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg" style={{ height: `${h}%` }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">Occupancy</p>
                    <div className="flex items-center justify-center h-20">
                      <div className="relative w-16 h-16">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="14" fill="none" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="4" />
                          <circle cx="18" cy="18" r="14" fill="none" stroke="#6366f1" strokeWidth="4" strokeDasharray="82 18" strokeLinecap="round" />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-900 dark:text-white">95%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Floating cards */}
            <div className="absolute -left-4 top-1/3 hidden lg:block bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-4 w-44 animate-slide-up">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-emerald-100 dark:bg-emerald-950 rounded-lg flex items-center justify-center">
                  <Check size={14} className="text-emerald-600" />
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-white">Fee Collected</span>
              </div>
              <p className="text-xl font-bold text-emerald-600">₹18.5L</p>
              <p className="text-xs text-slate-500">99% collection rate</p>
            </div>
            <div className="absolute -right-4 top-1/4 hidden lg:block bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-4 w-44 animate-slide-up">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 bg-indigo-100 dark:bg-indigo-950 rounded-lg flex items-center justify-center">
                  <Users size={14} className="text-indigo-600" />
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-white">Students</span>
              </div>
              <p className="text-xl font-bold text-indigo-600">300</p>
              <p className="text-xs text-slate-500">Active residents</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {[
            { label: "Students", end: 300 },
            { label: "Rooms", end: 120 },
            { label: "Beds", end: 480 },
            { label: "Occupancy", end: 95, suffix: "%" },
            { label: "Monthly Collection", end: 185, prefix: "₹", suffix: "L" },
            { label: "Collection Rate", end: 99, suffix: "%" },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-extrabold text-white mb-1">
                <CountUp end={s.end} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="text-indigo-200 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────────────── */}
      <section id="features" className="py-20 px-4 sm:px-6 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Everything you need</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">Powerful Features for Modern Hostels</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">All the tools you need to manage your hostel efficiently — in a single, beautiful platform.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className="group p-5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-lg transition-all duration-200 bg-white dark:bg-slate-900">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon size={20} className="text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-sm">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ──────────────────────────────────── */}
      <section id="benefits" className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Why choose us</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6">Transform Your Hostel Operations Today</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">Say goodbye to spreadsheets and paper registers. Our system automates everything from admissions to fee collection, giving you more time to focus on what matters.</p>
            <div className="grid grid-cols-2 gap-3">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-indigo-100 dark:bg-indigo-950 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check size={11} className="text-indigo-600" />
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{b}</span>
                </div>
              ))}
            </div>
            <Link href="/dashboard" className="btn-primary mt-8 w-fit px-6 py-3">
              See it in action <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: TrendingUp, title: "Revenue Up", value: "+40%", desc: "Average increase in fee collection", color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-950" },
              { icon: Clock, title: "Time Saved", value: "8hrs/day", desc: "Admin time saved on manual work", color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-950" },
              { icon: Users, title: "Student Capacity", value: "480+", desc: "Beds managed per campus", color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-950" },
              { icon: FileText, title: "Digital Receipts", value: "100%", desc: "All payments have instant receipts", color: "text-amber-600", bg: "bg-amber-50 dark:bg-amber-950" },
            ].map((card, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-card">
                <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <card.icon size={18} className={card.color} />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{card.value}</p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{card.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section id="testimonials" className="py-20 px-4 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2">Trusted by institutions</p>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">What Our Customers Say</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-5 text-sm">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role} · {t.org}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to Modernize Your Hostel?</h2>
          <p className="text-indigo-200 mb-8 text-lg">Join 500+ hostels already managing smarter with our platform.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="bg-white text-indigo-700 font-semibold px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-colors text-base">
              Book Free Demo
            </button>
            <Link href="/dashboard" className="bg-indigo-500/40 hover:bg-indigo-500/60 text-white font-semibold px-8 py-4 rounded-2xl transition-colors text-base flex items-center justify-center gap-2">
              Explore Dashboard <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Building2 size={15} className="text-white" />
            </div>
            <span className="font-extrabold text-white">HostelOS</span>
          </div>
          <p className="text-sm text-slate-500 text-center">© 2025 Sunrise Hostel Management System. All rights reserved.</p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
