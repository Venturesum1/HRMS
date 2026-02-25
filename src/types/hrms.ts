export interface Employee {
  id: string;
  employeeCode: string;
  name: string;
  department: string;
  designation: string;
  joiningDate: string;
  contact: string;
  email: string;
  basicSalary: number;
  status: "active" | "inactive";
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeCode: string;
  date: string;
  status: "Present" | "Absent" | "Half Day" | "On Leave" | "Paid Leave" | "Unpaid Leave";
  month: number;
  year: number;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  leaveType: "Sick" | "Casual" | "Paid";
  fromDate: string;
  toDate: string;
  numberOfDays: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  month: number;
  year: number;
  appliedAt: string;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  description: string;
  lastDate: string;
  status: "open" | "closed";
}

export interface Applicant {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  resumeLink: string;
  status: "Applied" | "Shortlisted" | "Interviewed" | "Selected" | "Rejected";
  appliedAt: string;
}

export interface Payslip {
  id: string;
  employeeId: string;
  employeeCode: string;
  employeeName: string;
  department: string;
  designation: string;
  joiningDate: string;
  month: number;
  year: number;
  basicSalary: number;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  halfDays: number;
  leaveDays: number;
  paidLeaveDays: number;
  unpaidLeaveDays: number;
  paidLeaveBalance: number;
  hra: number;
  travelAllowance: number;
  bonusIncentive: number;
  pf: number;
  tax: number;
  absentDeduction: number;
  halfDayDeduction: number;
  totalEarnings: number;
  totalDeductions: number;
  netSalary: number;
  generatedAt: string;
  isFinalSettlement?: boolean;
  periodStartDate?: string;
  periodEndDate?: string;
  workedDays?: number;
}

export const DEPARTMENTS = ["IT", "HR", "Finance", "Sales", "Marketing", "Operations","Design"];
