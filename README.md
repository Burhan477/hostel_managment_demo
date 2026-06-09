# 🏨 Sunrise Student Hostel Management System

A modern, premium SaaS demo for Student Hostel Management built with **Next.js 14 + TypeScript + Tailwind CSS**.

---

## 🚀 Quick Start

> **Node.js 18+** is required.

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## 📁 Project Structure

```
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/page.tsx    # Main dashboard
│   ├── students/page.tsx     # Student management (core)
│   ├── rooms/page.tsx        # Room & bed management
│   ├── attendance/page.tsx   # Attendance tracking
│   ├── fees/page.tsx         # Fees & payments
│   ├── leaves/page.tsx       # Leave management
│   ├── visitors/page.tsx     # Visitor register
│   ├── complaints/page.tsx   # Complaint tracking
│   ├── notices/page.tsx      # Notice board
│   ├── analytics/page.tsx    # Analytics dashboard
│   └── settings/page.tsx     # Settings
├── components/
│   ├── layout/               # Sidebar, Navbar, AppLayout
│   └── ui/                   # StatCard, Modal, Drawer, Badge, ProgressBar
├── lib/
│   ├── mockData.ts           # All realistic mock data (300 students, etc.)
│   ├── types.ts              # TypeScript interfaces
│   └── utils.ts              # Helper functions
├── tailwind.config.ts
└── package.json
```

---

## ✨ Features

| Module | Description |
|--------|-------------|
| **Landing Page** | Hero, features, animated stats, testimonials, CTA |
| **Dashboard** | Stats, charts (Recharts), recent activity, quick actions |
| **Students** | Table with search/filter, 6-step add modal, profile drawer, payment modal |
| **Rooms & Beds** | Visual room cards with bed layout, occupancy indicators |
| **Attendance** | Daily register, weekly/monthly charts, toggle status |
| **Fees & Payments** | Revenue charts, pending list, payment history, receipts |
| **Leave Management** | Kanban board (Pending/Approved/Rejected) |
| **Visitors** | Entry/exit log, live "inside hostel" indicator |
| **Complaints** | Kanban with categories, priority, status workflow |
| **Notice Board** | Pinned + categorised notices |
| **Analytics** | KPIs, radar chart, all trend charts |
| **Settings** | Hostel info, room config, fee structure, appearance, etc. |

---

## 🎨 Design System

- **Colors**: Indigo/Purple gradient primary palette
- **Dark Mode**: Full dark mode support (toggle in navbar)
- **Typography**: Inter font
- **Components**: Glassmorphism cards, premium shadows, smooth animations
- **Charts**: Recharts (Area, Bar, Line, Pie, Radar)
- **Icons**: Lucide React

---

## 📊 Mock Data

- 300 students with realistic Indian names
- 120 rooms across 4 floors (480 beds)
- 456 occupied beds (95% occupancy)
- 250 payment records
- 150 visitor logs
- 50 complaints, 30 leave requests, 12 notices

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** (analytics)
- **Lucide React** (icons)
- **clsx + tailwind-merge** (utility)
