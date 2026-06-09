export type Gender = "Male" | "Female";
export type FeeStatus = "Paid" | "Partial" | "Pending" | "Overdue";
export type DepositStatus = "Paid" | "Pending";
export type StudentStatus = "Active" | "Inactive" | "Checked Out";
export type PaymentMode = "Cash" | "UPI" | "Bank Transfer" | "Card";
export type AttendanceStatus = "Present" | "Absent" | "Leave" | "Late";
export type ComplaintStatus = "New" | "In Progress" | "Resolved";
export type LeaveStatus = "Pending" | "Approved" | "Rejected";
export type NoticeCategory = "Academic" | "Hostel Rules" | "Holiday" | "Maintenance" | "Emergency" | "General";

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: "Single" | "Double" | "Triple" | "Quad";
  capacity: number;
  occupied: number;
  monthlyFee: number;
  isAC: boolean;
  hasAttachedWashroom: boolean;
  gender: Gender;
  status: "Available" | "Full" | "Maintenance";
  beds: Bed[];
}

export interface Bed {
  id: string;
  roomId: string;
  bedNumber: string;
  isOccupied: boolean;
  studentId?: string;
}

export interface Student {
  id: string;
  studentId: string;
  name: string;
  photo: string;
  dob: string;
  gender: Gender;
  mobile: string;
  email: string;
  address: string;
  college: string;
  course: string;
  semester: string;
  enrollmentNumber: string;
  fatherName: string;
  motherName: string;
  guardianName: string;
  guardianMobile: string;
  emergencyContact: string;
  roomId: string;
  roomNumber: string;
  bedId: string;
  bedNumber: string;
  floor: number;
  joinDate: string;
  status: StudentStatus;
  feeStatus: FeeStatus;
  depositStatus: DepositStatus;
  admissionFee: number;
  securityDeposit: number;
  monthlyFee: number;
  foodCharges: number;
  otherCharges: number;
  discount: number;
  totalFee: number;
  depositAmount: number;
  amountReceived: number;
  pendingAmount: number;
  nextDueDate: string;
}

export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  receiptNo: string;
  date: string;
  amount: number;
  mode: PaymentMode;
  transactionId?: string;
  remarks?: string;
  remainingBalance: number;
  status: "Completed" | "Partial";
}

export interface Attendance {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  status: AttendanceStatus;
  roomNumber: string;
}

export interface Visitor {
  id: string;
  visitorName: string;
  studentId: string;
  studentName: string;
  relationship: string;
  phone: string;
  purpose: string;
  entryTime: string;
  exitTime?: string;
  date: string;
  status: "Inside" | "Completed";
}

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  category: "Electricity" | "Water" | "Cleaning" | "Food" | "Internet" | "Maintenance" | "Security" | "Other";
  priority: "Low" | "Medium" | "High" | "Critical";
  description: string;
  status: ComplaintStatus;
  createdAt: string;
  resolvedAt?: string;
}

export interface Leave {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: LeaveStatus;
  appliedAt: string;
  approvedBy?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: NoticeCategory;
  isPinned: boolean;
  createdAt: string;
  createdBy: string;
  expiresAt?: string;
}
