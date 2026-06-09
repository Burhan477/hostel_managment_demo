import type { Student, Room, Bed, Payment, Attendance, Visitor, Complaint, Leave, Notice } from "./types";

// ── helpers ──────────────────────────────────────────────
const indianNames = [
  "Aarav Sharma","Arjun Patel","Rohan Verma","Vikram Singh","Amit Kumar",
  "Rahul Gupta","Karan Mehta","Siddharth Joshi","Ankit Yadav","Nikhil Reddy",
  "Aditya Nair","Rajan Pillai","Suresh Iyer","Deepak Mishra","Manish Saxena",
  "Vishal Tiwari","Rohit Chopra","Sachin Kaur","Puneet Malhotra","Arun Bhatia",
  "Priya Agarwal","Sneha Desai","Pooja Sharma","Neha Singh","Divya Kumar",
  "Kavya Nair","Anjali Patel","Simran Kaur","Ritu Verma","Preeti Gupta",
  "Dhruv Shah","Parth Modi","Harsh Pandya","Yash Trivedi","Dev Solanki",
  "Raj Raval","Nirav Bhatt","Jay Vyas","Krunal Jani","Mitul Patel",
  "Swati Mishra","Rani Devi","Meena Kumari","Sunita Yadav","Lalita Joshi",
  "Mona Singh","Rita Verma","Geeta Sharma","Seema Patel","Pooja Gupta",
  "Kartik Arora","Shubham Garg","Varun Kapoor","Vivek Bansal","Mohit Jain",
  "Tarun Ahuja","Gaurav Walia","Piyush Batra","Rahul Khanna","Amit Sethi",
  "Ritesh Bakshi","Akash Chaudhary","Sumit Tyagi","Sunil Rawat","Manoj Negi",
  "Hemant Bisht","Ajay Rana","Pradeep Thakur","Lokesh Chauhan","Sanjay Dubey",
  "Ramesh Pandey","Dinesh Shukla","Girish Tripathi","Anil Srivastava","Mukesh Upadhyay",
  "Satish Kumar","Rakesh Yadav","Naresh Verma","Suresh Prasad","Rajesh Mishra",
  "Mahesh Tiwari","Kamlesh Gupta","Santosh Singh","Umesh Patel","Yogesh Shah",
  "Brijesh Mehta","Hitesh Joshi","Kishore Reddy","Ganesh Pillai","Navin Nair",
  "Praveen Iyer","Naveen Menon","Sreejith Nambiar","Vishnu Gopalan","Abhijit Das",
  "Sourav Banerjee","Subhajit Roy","Arnab Ghosh","Saikat Bose","Debanjan Dey",
  "Abhishek Chatterjee","Rajdeep Biswas","Suman Sarkar","Prosenjit Mandal","Dipankar Paul",
  "Ishaan Verma","Tanmay Joshi","Shreyas Kulkarni","Atharva Patil","Omkar Deshmukh",
  "Tejas Jadhav","Prathamesh Shinde","Ajinkya More","Nikhil Pawar","Rohit Thakare",
  "Ananya Iyer","Bhavna Sharma","Chaitra Reddy","Deeksha Singh","Esha Patel"
];

const colleges = [
  "Mumbai University","IIT Bombay","VJTI Mumbai","SPIT Mumbai","DJ Sanghvi",
  "KJ Somaiya","Sardar Patel College","NM College","Ruia College","Elphinstone College",
  "Pune University","MIT Pune","COEP Pune","VIT Pune","Symbiosis Pune",
  "Nagpur University","VNIT Nagpur","YCCE Nagpur","KDK College","Priyadarshini",
  "Gujarat University","LD Engineering","BVM Engineering","Nirma University","GLS University"
];

const courses = [
  "B.Tech Computer Science","B.Tech Electronics","B.Tech Mechanical","B.Tech Civil","B.Tech Chemical",
  "BCA","MCA","B.Sc Computer Science","B.Sc Physics","B.Sc Chemistry",
  "B.Com","M.Com","MBA","BBA","B.Arch",
  "MBBS","BDS","B.Pharm","M.Pharm","Nursing",
  "BA Economics","BA English","MA Economics","M.Sc Physics","M.Tech CS"
];

const floorNames: Record<number, string> = { 1: "Ground Floor", 2: "First Floor", 3: "Second Floor", 4: "Third Floor" };

function randomInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randomFrom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function randomDate(from: Date, to: Date) {
  return new Date(from.getTime() + Math.random() * (to.getTime() - from.getTime())).toISOString().split("T")[0];
}
function futureDate(days: number) {
  const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().split("T")[0];
}

// ── ROOMS (120 rooms, 480 beds) ──────────────────────────
export const rooms: Room[] = [];
export const beds: Bed[] = [];

let bedCounter = 1;
const roomTypes: Array<{ type: Room["type"]; capacity: number }> = [
  { type: "Single", capacity: 1 },
  { type: "Double", capacity: 2 },
  { type: "Triple", capacity: 3 },
  { type: "Quad", capacity: 4 },
];

// 120 rooms across 4 floors, mix of boys/girls
for (let floor = 1; floor <= 4; floor++) {
  for (let r = 1; r <= 30; r++) {
    const roomNum = `${floor}${String(r).padStart(2, "0")}`;
    const rtObj = r <= 5 ? roomTypes[0] : r <= 15 ? roomTypes[1] : r <= 24 ? roomTypes[2] : roomTypes[3];
    const isAC = r % 3 === 0;
    const gender: "Male" | "Female" = floor <= 2 ? "Male" : "Female";
    const roomBeds: Bed[] = [];
    for (let b = 1; b <= rtObj.capacity; b++) {
      const bed: Bed = { id: `bed-${bedCounter}`, roomId: `room-${floor}-${r}`, bedNumber: `${roomNum}-B${b}`, isOccupied: false };
      roomBeds.push(bed);
      beds.push(bed);
      bedCounter++;
    }
    rooms.push({
      id: `room-${floor}-${r}`, number: roomNum, floor, type: rtObj.type,
      capacity: rtObj.capacity, occupied: 0, monthlyFee: isAC ? 8000 : 5000,
      isAC, hasAttachedWashroom: r % 4 === 0, gender,
      status: "Available", beds: roomBeds,
    });
  }
}

// ── STUDENTS (300) ───────────────────────────────────────
export const students: Student[] = [];

const feeStatuses: Array<Student["feeStatus"]> = ["Paid","Partial","Pending","Overdue"];
const depositStatuses: Array<Student["depositStatus"]> = ["Paid","Pending"];

// Assign beds to students (456 occupied out of 480)
let allocBeds = beds.filter(b => !b.isOccupied).slice(0, 456);
let allocIdx = 0;

for (let i = 0; i < 300; i++) {
  const name = indianNames[i % indianNames.length] + (i >= indianNames.length ? ` ${Math.floor(i / indianNames.length) + 1}` : "");
  const college = randomFrom(colleges);
  const course = randomFrom(courses);
  const feeStatus = feeStatuses[i % 4];
  const depositStatus = i % 6 === 0 ? "Pending" : "Paid";
  const monthlyFee = randomFrom([5000, 6000, 7000, 8000]);
  const totalFee = monthlyFee * 12;
  const depositAmount = 10000;
  const amountReceived = feeStatus === "Paid" ? totalFee : feeStatus === "Partial" ? Math.floor(totalFee * 0.6) : feeStatus === "Pending" ? 0 : Math.floor(totalFee * 0.3);
  const pendingAmount = totalFee - amountReceived;

  const assignedBed = allocBeds[allocIdx % allocBeds.length];
  allocIdx++;
  assignedBed.isOccupied = true;
  assignedBed.studentId = `STU${String(1001 + i).padStart(4, "0")}`;

  const room = rooms.find(r => r.id === assignedBed.roomId)!;
  if (room) room.occupied = Math.min(room.occupied + 1, room.capacity);

  students.push({
    id: `student-${i + 1}`,
    studentId: `STU${String(1001 + i).padStart(4, "0")}`,
    name,
    photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/ /g, "")}`,
    dob: randomDate(new Date("1998-01-01"), new Date("2006-01-01")),
    gender: i % 3 === 0 ? "Female" : "Male",
    mobile: `+91 ${randomInt(7000000000, 9999999999)}`,
    email: `${name.split(" ")[0].toLowerCase()}${1000 + i}@email.com`,
    address: `${randomInt(1, 500)}, ${randomFrom(["Gandhi Nagar","Shivaji Park","Andheri East","Bandra West","Borivali","Thane","Pune Road"])} - ${randomInt(400001, 411099)}`,
    college, course,
    semester: `Semester ${randomInt(1, 8)}`,
    enrollmentNumber: `EN${randomInt(10000000, 99999999)}`,
    fatherName: `${randomFrom(["Ramesh","Suresh","Mahesh","Rakesh","Dinesh","Naresh","Rajesh"])} ${name.split(" ")[1]}`,
    motherName: `${randomFrom(["Sunita","Anita","Kavita","Savita","Geeta","Rita","Meena"])} ${name.split(" ")[1]}`,
    guardianName: `${randomFrom(["Ramesh","Suresh","Mahesh"])} ${name.split(" ")[1]}`,
    guardianMobile: `+91 ${randomInt(7000000000, 9999999999)}`,
    emergencyContact: `+91 ${randomInt(7000000000, 9999999999)}`,
    roomId: room?.id || "",
    roomNumber: room?.number || "",
    bedId: assignedBed.id,
    bedNumber: assignedBed.bedNumber,
    floor: room?.floor || 1,
    joinDate: randomDate(new Date("2023-06-01"), new Date("2025-01-01")),
    status: i < 285 ? "Active" : i < 295 ? "Inactive" : "Checked Out",
    feeStatus, depositStatus,
    admissionFee: 2000,
    securityDeposit: depositAmount,
    monthlyFee,
    foodCharges: randomFrom([0, 2000, 2500, 3000]),
    otherCharges: randomFrom([0, 500, 1000]),
    discount: i % 10 === 0 ? 1000 : 0,
    totalFee,
    depositAmount,
    amountReceived,
    pendingAmount,
    nextDueDate: futureDate(randomInt(1, 45)),
  });
}

// Update room statuses
rooms.forEach(r => {
  if (r.occupied === r.capacity) r.status = "Full";
  else if (r.occupied === 0) r.status = "Available";
});

// ── PAYMENTS (250) ────────────────────────────────────────
export const payments: Payment[] = [];
const paymentModes: Array<Payment["mode"]> = ["Cash", "UPI", "Bank Transfer", "Card"];
for (let i = 0; i < 250; i++) {
  const student = students[i % students.length];
  const amount = randomFrom([5000, 6000, 7000, 8000, 10000, 15000, 20000]);
  payments.push({
    id: `pay-${i + 1}`,
    studentId: student.id,
    studentName: student.name,
    receiptNo: `REC${String(2024001 + i).padStart(7, "0")}`,
    date: randomDate(new Date("2024-04-01"), new Date("2025-06-01")),
    amount,
    mode: randomFrom(paymentModes),
    transactionId: `TXN${randomInt(100000000, 999999999)}`,
    remarks: randomFrom(["Monthly fee", "Security deposit", "Partial payment", "Advance payment", ""]),
    remainingBalance: randomInt(0, 20000),
    status: i % 5 === 0 ? "Partial" : "Completed",
  });
}

// ── ATTENDANCE (100 records today) ───────────────────────
export const attendance: Attendance[] = [];
const attStatuses: Array<Attendance["status"]> = ["Present","Present","Present","Present","Absent","Leave","Late"];
const today = new Date().toISOString().split("T")[0];
for (let i = 0; i < 300; i++) {
  const s = students[i];
  attendance.push({
    id: `att-${i + 1}`,
    studentId: s.id,
    studentName: s.name,
    date: today,
    status: randomFrom(attStatuses),
    roomNumber: s.roomNumber,
  });
}

// ── VISITORS (150) ────────────────────────────────────────
export const visitors: Visitor[] = [];
const relationships = ["Father","Mother","Brother","Sister","Uncle","Aunt","Friend","Guardian","Relative"];
const purposes = ["Family Visit","Document Collection","Health Check","Festival Visit","Admission Process","General Visit"];
for (let i = 0; i < 150; i++) {
  const student = students[i % students.length];
  const date = randomDate(new Date("2025-01-01"), new Date("2025-06-09"));
  const entryHour = randomInt(9, 17);
  const hasExit = i % 5 !== 0;
  visitors.push({
    id: `vis-${i + 1}`,
    visitorName: randomFrom(indianNames),
    studentId: student.id,
    studentName: student.name,
    relationship: randomFrom(relationships),
    phone: `+91 ${randomInt(7000000000, 9999999999)}`,
    purpose: randomFrom(purposes),
    entryTime: `${String(entryHour).padStart(2, "0")}:${randomFrom(["00","15","30","45"])}`,
    exitTime: hasExit ? `${String(entryHour + randomInt(1, 3)).padStart(2, "0")}:${randomFrom(["00","15","30","45"])}` : undefined,
    date,
    status: hasExit ? "Completed" : "Inside",
  });
}

// ── COMPLAINTS (50) ──────────────────────────────────────
export const complaints: Complaint[] = [];
const categories: Array<Complaint["category"]> = ["Electricity","Water","Cleaning","Food","Internet","Maintenance","Security","Other"];
const priorities: Array<Complaint["priority"]> = ["Low","Medium","High","Critical"];
const complaintStatuses: Array<Complaint["status"]> = ["New","In Progress","Resolved"];
const descriptions: Record<Complaint["category"], string[]> = {
  Electricity: ["Power cut in room","Fan not working","Light bulb fused","Switchboard sparking","No power in washroom"],
  Water: ["No water supply","Hot water not available","Water leakage from tap","Tap broken","Washroom blockage"],
  Cleaning: ["Room not cleaned","Washroom dirty","Corridor needs cleaning","Garbage not collected","Bad smell in corridor"],
  Food: ["Food quality poor","Late food delivery","Insufficient quantity","Menu not followed","Unhygienic food"],
  Internet: ["WiFi not working","Slow internet speed","Router issue in room","No signal in room","Frequent disconnection"],
  Maintenance: ["Door lock broken","Window broken","Bed damaged","Wardrobe not closing","Ceiling leaking"],
  Security: ["Unknown person in hostel","Lock broken","CCTV not working","Suspicious activity","Gate not secured"],
  Other: ["Noise disturbance","Room allocation issue","General request","Suggestion","Other issue"],
};
for (let i = 0; i < 50; i++) {
  const student = students[i % students.length];
  const category = categories[i % categories.length];
  const status = complaintStatuses[i % 3];
  complaints.push({
    id: `comp-${i + 1}`,
    studentId: student.id,
    studentName: student.name,
    roomNumber: student.roomNumber,
    category,
    priority: randomFrom(priorities),
    description: randomFrom(descriptions[category]),
    status,
    createdAt: randomDate(new Date("2025-01-01"), new Date("2025-06-09")),
    resolvedAt: status === "Resolved" ? randomDate(new Date("2025-02-01"), new Date("2025-06-09")) : undefined,
  });
}

// ── LEAVES (30) ──────────────────────────────────────────
export const leaves: Leave[] = [];
const leaveReasons = [
  "Family function","Medical emergency","Festival at home","Exam preparation at home",
  "Personal work","Family emergency","Vacation","Wedding ceremony","Health checkup"
];
const leaveStatuses: Array<Leave["status"]> = ["Pending","Approved","Rejected"];
for (let i = 0; i < 30; i++) {
  const student = students[i % students.length];
  const fromDate = randomDate(new Date("2025-04-01"), new Date("2025-07-01"));
  const fd = new Date(fromDate);
  fd.setDate(fd.getDate() + randomInt(2, 7));
  leaves.push({
    id: `leave-${i + 1}`,
    studentId: student.id,
    studentName: student.name,
    roomNumber: student.roomNumber,
    fromDate,
    toDate: fd.toISOString().split("T")[0],
    reason: randomFrom(leaveReasons),
    status: leaveStatuses[i % 3],
    appliedAt: randomDate(new Date("2025-03-01"), new Date("2025-06-09")),
    approvedBy: i % 3 !== 0 ? "Admin" : undefined,
  });
}

// ── NOTICES (12) ─────────────────────────────────────────
export const notices: Notice[] = [
  { id: "n1", title: "Hostel Fees Due – July 2025", content: "All students are reminded to pay their hostel fees before July 15, 2025. Late payment will attract a fine of ₹500 per week.", category: "General", isPinned: true, createdAt: "2025-06-01", createdBy: "Warden" },
  { id: "n2", title: "Independence Day Celebration", content: "A special Independence Day programme will be held on August 15, 2025 at 8:00 AM in the hostel premises. All students must attend.", category: "Academic", isPinned: true, createdAt: "2025-07-28", createdBy: "Admin" },
  { id: "n3", title: "Water Supply Interruption", content: "Due to pipeline maintenance, water supply will be interrupted on June 12, 2025 from 8 AM to 2 PM. Students are requested to store water in advance.", category: "Maintenance", isPinned: false, createdAt: "2025-06-08", createdBy: "Maintenance Team" },
  { id: "n4", title: "New Hostel Rules – Effective Immediately", content: "New hostel rules have been issued. Please note: Visitors are not allowed after 8 PM. All students must return by 10 PM. No loud music after 11 PM.", category: "Hostel Rules", isPinned: true, createdAt: "2025-05-15", createdBy: "Warden" },
  { id: "n5", title: "Holiday Notice – Ganesh Chaturthi", content: "The hostel office will remain closed on September 5-6, 2025 on account of Ganesh Chaturthi. Emergency contact: +91 9876543210.", category: "Holiday", isPinned: false, createdAt: "2025-08-20", createdBy: "Admin" },
  { id: "n6", title: "Electricity Maintenance – Ground Floor", content: "Electrical maintenance work will be carried out on June 15, 2025 on Ground Floor from 10 AM to 4 PM. Power will be shut during this period.", category: "Maintenance", isPinned: false, createdAt: "2025-06-05", createdBy: "Maintenance" },
  { id: "n7", title: "Important – Aadhar Verification Drive", content: "All students are required to submit a copy of their Aadhar card to the hostel office by June 20, 2025 for verification purposes.", category: "Academic", isPinned: false, createdAt: "2025-06-03", createdBy: "Admin" },
  { id: "n8", title: "Emergency Contact Update", content: "All students must update their emergency contact details by June 25, 2025. Meet the hostel office during working hours (10 AM – 5 PM).", category: "Emergency", isPinned: false, createdAt: "2025-06-02", createdBy: "Warden" },
  { id: "n9", title: "Gym Timing Change", content: "The hostel gym timings have been revised. New timings: Morning 5:30 AM – 8:00 AM, Evening 5:00 PM – 8:00 PM.", category: "General", isPinned: false, createdAt: "2025-05-28", createdBy: "Admin" },
  { id: "n10", title: "Monsoon Preparedness Advisory", content: "Students are advised to secure their belongings during the upcoming monsoon season. Report any water leakage to the maintenance team immediately.", category: "Emergency", isPinned: false, createdAt: "2025-05-25", createdBy: "Warden" },
  { id: "n11", title: "Mess Menu Update – June 2025", content: "The hostel mess menu has been updated for June 2025. New menu includes improved breakfast options and regional cuisine on weekends.", category: "General", isPinned: false, createdAt: "2025-05-31", createdBy: "Mess Committee" },
  { id: "n12", title: "Exam Hall Ticket Collection", content: "Students appearing for university exams must collect their hall tickets from the hostel office. Bring your student ID card.", category: "Academic", isPinned: false, createdAt: "2025-05-20", createdBy: "Admin" },
];

// ── ANALYTICS DATA ────────────────────────────────────────
export const monthlyRevenue = [
  { month: "Jan", revenue: 1420000, target: 1500000 },
  { month: "Feb", revenue: 1380000, target: 1500000 },
  { month: "Mar", revenue: 1510000, target: 1500000 },
  { month: "Apr", revenue: 1465000, target: 1500000 },
  { month: "May", revenue: 1590000, target: 1500000 },
  { month: "Jun", revenue: 1850000, target: 1800000 },
];

export const monthlyAttendance = [
  { month: "Jan", present: 87, absent: 8, leave: 5 },
  { month: "Feb", present: 90, absent: 6, leave: 4 },
  { month: "Mar", present: 85, absent: 9, leave: 6 },
  { month: "Apr", present: 92, absent: 5, leave: 3 },
  { month: "May", present: 88, absent: 7, leave: 5 },
  { month: "Jun", present: 91, absent: 6, leave: 3 },
];

export const studentGrowth = [
  { month: "Jan 24", students: 240 },
  { month: "Apr 24", students: 265 },
  { month: "Jul 24", students: 280 },
  { month: "Oct 24", students: 290 },
  { month: "Jan 25", students: 295 },
  { month: "Apr 25", students: 300 },
];

export const occupancyData = [
  { name: "Occupied", value: 456, color: "#6366f1" },
  { name: "Available", value: 24, color: "#e2e8f0" },
];

export const feeStatusData = [
  { name: "Paid", value: 156, color: "#10b981" },
  { name: "Partial", value: 72, color: "#f59e0b" },
  { name: "Pending", value: 45, color: "#ef4444" },
  { name: "Overdue", value: 27, color: "#dc2626" },
];

export const complaintData = [
  { name: "New", value: complaints.filter(c => c.status === "New").length, color: "#ef4444" },
  { name: "In Progress", value: complaints.filter(c => c.status === "In Progress").length, color: "#f59e0b" },
  { name: "Resolved", value: complaints.filter(c => c.status === "Resolved").length, color: "#10b981" },
];

// ── SUMMARY STATS ─────────────────────────────────────────
export const stats = {
  totalStudents: students.length,
  activeStudents: students.filter(s => s.status === "Active").length,
  occupiedBeds: beds.filter(b => b.isOccupied).length,
  availableBeds: beds.filter(b => !b.isOccupied).length,
  totalBeds: beds.length,
  totalRooms: rooms.length,
  todayPresent: attendance.filter(a => a.status === "Present").length,
  todayAbsent: attendance.filter(a => a.status === "Absent").length,
  todayLeave: attendance.filter(a => a.status === "Leave").length,
  todayLate: attendance.filter(a => a.status === "Late").length,
  monthlyFeeCollection: 1850000,
  pendingFees: students.filter(s => s.feeStatus !== "Paid").reduce((acc, s) => acc + s.pendingAmount, 0),
  totalDeposits: students.reduce((acc, s) => acc + s.depositAmount, 0),
  activeLeaves: leaves.filter(l => l.status === "Pending").length,
  activeComplaints: complaints.filter(c => c.status !== "Resolved").length,
  todayVisitors: visitors.filter(v => v.date === today).length,
};
