import { Employee, AttendanceRecord, LeaveRequest, Job, Applicant, Payslip } from "@/types/hrms";

const STORAGE_KEYS = {
  employees: "hrms_employees",
  attendance: "hrms_attendance",
  leaves: "hrms_leaves",
  jobs: "hrms_jobs",
  applicants: "hrms_applicants",
  payslips: "hrms_payslips",
  auth: "hrms_auth",
};

function get<T>(key: string, fallback: T[] = []): T[] {
  try {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : fallback;
  } catch { return fallback; }
}

function set<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

// SEED DATA
// const seedEmployees: Employee[] = [
//   { id: "1", employeeCode: "EMP001", name: "Neha Kanwar", department: "Marketing", designation: "SEO Team Lead", joiningDate: "2025-08-21", contact: "9876543201", email: "neha.kanwar@webtech99.com", basicSalary: 35000, status: "active" },

//   { id: "2", employeeCode: "EMP002", name: "Apurva Sood", department: "Marketing", designation: "SEO Executive", joiningDate: "2025-09-11", contact: "9876543202", email: "apurva@webtech99.com", basicSalary: 22000, status: "active" },

//   { id: "3", employeeCode: "EMP003", name: "Munish", department: "Marketing", designation: "SEO Executive", joiningDate: "2025-10-07", contact: "9876543203", email: "munish@webtech99.com", basicSalary: 22000, status: "active" },

//   { id: "4", employeeCode: "EMP004", name: "Rajdeep", department: "Marketing", designation: "Content Writer", joiningDate: "2025-12-15", contact: "9876543204", email: "rajdeep@webtech99.com", basicSalary: 18000, status: "active" },

//   { id: "5", employeeCode: "EMP005", name: "Amisha", department: "Marketing", designation: "Content Writer", joiningDate: "2025-09-01", contact: "9876543205", email: "amisha@webtech99.com", basicSalary: 18000, status: "active" },

//   { id: "6", employeeCode: "EMP006", name: "Harman", department: "Design", designation: "Web Designer", joiningDate: "2025-05-06", contact: "9876543206", email: "harman@webtech99.com", basicSalary: 25000, status: "active" },

//   { id: "7", employeeCode: "EMP007", name: "Parvinder Singh", department: "Design", designation: "Web Designer", joiningDate: "2025-11-11", contact: "9876543207", email: "parvinder@webtech99.com", basicSalary: 25000, status: "active" },

//   { id: "8", employeeCode: "EMP008", name: "Maninder Singh", department: "IT", designation: "Software Engineer", joiningDate: "2025-01-10", contact: "9876543208", email: "maninder@webtech99.com", basicSalary: 40000, status: "active" },

//   { id: "9", employeeCode: "EMP009", name: "Jashandeep Singh", department: "Design", designation: "UI/UX Designer", joiningDate: "2025-03-03", contact: "9876543209", email: "jashandeep@webtech99.com", basicSalary: 30000, status: "active" },

//   { id: "10", employeeCode: "EMP010", name: "Vikas", department: "Sales", designation: "Business Development Executive", joiningDate: "2025-11-17", contact: "9876543210", email: "vikas@webtech99.com", basicSalary: 23000, status: "active" },

//   { id: "11", employeeCode: "EMP011", name: "Ritika", department: "Sales", designation: "Business Development Executive", joiningDate: "2025-03-20", contact: "9876543211", email: "ritika@webtech99.com", basicSalary: 23000, status: "active" },

//   { id: "12", employeeCode: "EMP012", name: "Taniya", department: "HR", designation: "HR Executive", joiningDate: "2025-12-08", contact: "9876543212", email: "taniya@webtech99.com", basicSalary: 20000, status: "active" },
// ];
const seedEmployees: Employee[] = [
  { id: "1", employeeCode: "EMP001", name: "Aarav Sharma", department: "Marketing", designation: "SEO Team Lead", joiningDate: "2025-08-21", contact: "9876543201", email: "aarav.sharma@webtech99.com", basicSalary: 35000, status: "active" },

  { id: "2", employeeCode: "EMP002", name: "Ishita Verma", department: "Marketing", designation: "SEO Executive", joiningDate: "2025-09-11", contact: "9876543202", email: "ishita.verma@webtech99.com", basicSalary: 22000, status: "active" },

  { id: "3", employeeCode: "EMP003", name: "Rohan Mehta", department: "Marketing", designation: "SEO Executive", joiningDate: "2025-10-07", contact: "9876543203", email: "rohan.mehta@webtech99.com", basicSalary: 22000, status: "active" },

  { id: "4", employeeCode: "EMP004", name: "Sneha Kapoor", department: "Marketing", designation: "Content Writer", joiningDate: "2025-12-15", contact: "9876543204", email: "sneha.kapoor@webtech99.com", basicSalary: 18000, status: "active" },

  { id: "5", employeeCode: "EMP005", name: "Kunal Malhotra", department: "Marketing", designation: "Content Writer", joiningDate: "2025-09-01", contact: "9876543205", email: "kunal.malhotra@webtech99.com", basicSalary: 18000, status: "active" },

  { id: "6", employeeCode: "EMP006", name: "Aditya Nair", department: "Design", designation: "Web Designer", joiningDate: "2025-05-06", contact: "9876543206", email: "aditya.nair@webtech99.com", basicSalary: 25000, status: "active" },

  { id: "7", employeeCode: "EMP007", name: "Pooja Reddy", department: "Design", designation: "Web Designer", joiningDate: "2025-11-11", contact: "9876543207", email: "pooja.reddy@webtech99.com", basicSalary: 25000, status: "active" },

  { id: "8", employeeCode: "EMP008", name: "Arjun Pillai", department: "IT", designation: "Software Engineer", joiningDate: "2025-01-10", contact: "9876543208", email: "arjun.pillai@webtech99.com", basicSalary: 40000, status: "active" },

  { id: "9", employeeCode: "EMP009", name: "Meera Iyer", department: "Design", designation: "UI/UX Designer", joiningDate: "2025-03-03", contact: "9876543209", email: "meera.iyer@webtech99.com", basicSalary: 30000, status: "active" },

  { id: "10", employeeCode: "EMP010", name: "Devansh Gupta", department: "Sales", designation: "Business Development Executive", joiningDate: "2025-11-17", contact: "9876543210", email: "devansh.gupta@webtech99.com", basicSalary: 23000, status: "active" },

  { id: "11", employeeCode: "EMP011", name: "Ananya Desai", department: "Sales", designation: "Business Development Executive", joiningDate: "2025-03-20", contact: "9876543211", email: "ananya.desai@webtech99.com", basicSalary: 23000, status: "active" },

  { id: "12", employeeCode: "EMP012", name: "Rahul Choudhary", department: "HR", designation: "HR Executive", joiningDate: "2025-12-08", contact: "9876543212", email: "rahul.choudhary@webtech99.com", basicSalary: 20000, status: "active" },
];

function initSeed() {
  if (!localStorage.getItem(STORAGE_KEYS.employees)) {
    set(STORAGE_KEYS.employees, seedEmployees);
  }
}
initSeed();

// AUTH
export function login(username: string, password: string): boolean {
  if (username === "admin" && password === "admin123") {
    localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify({ username, loggedIn: true, loginTime: Date.now() }));
    return true;
  }
  return false;
}

export function isLoggedIn(): boolean {
  try {
    const d = localStorage.getItem(STORAGE_KEYS.auth);
    if (!d) return false;
    const auth = JSON.parse(d);
    // Auto-logout after 8 hours
    if (Date.now() - auth.loginTime > 8 * 60 * 60 * 1000) {
      logout();
      return false;
    }
    return auth.loggedIn;
  } catch { return false; }
}

export function logout() {
  localStorage.removeItem(STORAGE_KEYS.auth);
}

// EMPLOYEES
export function getEmployees(): Employee[] { return get<Employee>(STORAGE_KEYS.employees); }
export function getActiveEmployees(): Employee[] { return getEmployees().filter(e => e.status === "active"); }

export function addEmployee(emp: Omit<Employee, "id" | "employeeCode" | "status">): Employee {
  const employees = getEmployees();
  const nextNum = employees.length + 1;
  const newEmp: Employee = {
    ...emp,
    id: crypto.randomUUID(),
    employeeCode: `EMP${String(nextNum).padStart(3, "0")}`,
    status: "active",
  };
  set(STORAGE_KEYS.employees, [...employees, newEmp]);
  return newEmp;
}

export function updateEmployee(id: string, data: Partial<Employee>) {
  const employees = getEmployees().map(e => e.id === id ? { ...e, ...data } : e);
  set(STORAGE_KEYS.employees, employees);
}

export function deleteEmployee(id: string) {
  updateEmployee(id, { status: "inactive" });
}

// ATTENDANCE
export function getAttendance(month?: number, year?: number): AttendanceRecord[] {
  let records = get<AttendanceRecord>(STORAGE_KEYS.attendance);
  if (month !== undefined && year !== undefined) {
    records = records.filter(r => r.month === month && r.year === year);
  }
  return records;
}

export function getEmployeeAttendance(employeeId: string, month: number, year: number): AttendanceRecord[] {
  return getAttendance(month, year).filter(r => r.employeeId === employeeId);
}

export function markAttendance(records: Omit<AttendanceRecord, "id">[]) {
  const existing = get<AttendanceRecord>(STORAGE_KEYS.attendance);
  const newRecords = records.map(r => {
    const existingRecord = existing.find(e => e.employeeId === r.employeeId && e.date === r.date);
    if (existingRecord) {
      return { ...existingRecord, status: r.status };
    }
    return { ...r, id: crypto.randomUUID() };
  });
  
  const updatedIds = new Set(newRecords.filter(r => existing.some(e => e.id === r.id)).map(r => r.id));
  const kept = existing.filter(e => !updatedIds.has(e.id));
  const brandNew = newRecords.filter(r => !updatedIds.has(r.id));
  const updated = newRecords.filter(r => updatedIds.has(r.id));
  
  set(STORAGE_KEYS.attendance, [...kept, ...updated, ...brandNew]);
}

// LEAVES
export function getLeaves(): LeaveRequest[] { return get<LeaveRequest>(STORAGE_KEYS.leaves); }

export function getPaidLeaveCount(employeeId: string, month: number, year: number): number {
  return getLeaves().filter(l => 
    l.employeeId === employeeId && l.month === month && l.year === year && 
    l.leaveType === "Paid" && l.status === "Approved"
  ).reduce((sum, l) => sum + l.numberOfDays, 0);
}

export function applyLeave(leave: Omit<LeaveRequest, "id" | "appliedAt">): { success: boolean; message: string } {
  if (leave.leaveType === "Paid") {
    const used = getPaidLeaveCount(leave.employeeId, leave.month, leave.year);
    if (used + leave.numberOfDays > 1) {
      return { success: false, message: "Paid leave limit reached for this month (max 1 per month)" };
    }
  }
  const leaves = getLeaves();
  const newLeave: LeaveRequest = { ...leave, id: crypto.randomUUID(), appliedAt: new Date().toISOString() };
  set(STORAGE_KEYS.leaves, [...leaves, newLeave]);
  return { success: true, message: "Leave applied successfully" };
}

export function updateLeaveStatus(id: string, status: "Approved" | "Rejected") {
  const leaves = getLeaves().map(l => l.id === id ? { ...l, status } : l);
  set(STORAGE_KEYS.leaves, leaves);
  
  if (status === "Approved") {
    const leave = leaves.find(l => l.id === id);
    if (leave) {
      // Mark attendance based on leave type
      const attendanceStatus: AttendanceRecord["status"] = leave.leaveType === "Paid" ? "Paid Leave" : "Unpaid Leave";
      const from = new Date(leave.fromDate);
      const to = new Date(leave.toDate);
      const records: Omit<AttendanceRecord, "id">[] = [];
      for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) {
        records.push({
          employeeId: leave.employeeId,
          employeeCode: leave.employeeCode,
          date: d.toISOString().split("T")[0],
          status: attendanceStatus,
          month: d.getMonth() + 1,
          year: d.getFullYear(),
        });
      }
      markAttendance(records);
    }
  }
}

// JOBS
export function getJobs(): Job[] { return get<Job>(STORAGE_KEYS.jobs); }

export function addJob(job: Omit<Job, "id">): Job {
  const jobs = getJobs();
  const newJob: Job = { ...job, id: crypto.randomUUID() };
  set(STORAGE_KEYS.jobs, [...jobs, newJob]);
  return newJob;
}

export function updateJob(id: string, data: Partial<Job>) {
  set(STORAGE_KEYS.jobs, getJobs().map(j => j.id === id ? { ...j, ...data } : j));
}

// APPLICANTS
export function getApplicants(jobId?: string): Applicant[] {
  let applicants = get<Applicant>(STORAGE_KEYS.applicants);
  if (jobId) applicants = applicants.filter(a => a.jobId === jobId);
  return applicants;
}

export function addApplicant(app: Omit<Applicant, "id" | "appliedAt">): Applicant {
  const applicants = getApplicants();
  const newApp: Applicant = { ...app, id: crypto.randomUUID(), appliedAt: new Date().toISOString() };
  set(STORAGE_KEYS.applicants, [...applicants, newApp]);
  return newApp;
}

export function updateApplicantStatus(id: string, status: Applicant["status"]) {
  set(STORAGE_KEYS.applicants, getApplicants().map(a => a.id === id ? { ...a, status } : a));
}

// PAYSLIP
export function calculatePayslip(employeeId: string, month: number, year: number, hra: number, travelAllowance: number, bonusIncentive: number, pf: number, tax: number): Payslip | null {
  const emp = getEmployees().find(e => e.id === employeeId);
  if (!emp) return null;

  const daysInMonth = new Date(year, month, 0).getDate();
  const attendance = getEmployeeAttendance(employeeId, month, year);
  
  const presentDays = attendance.filter(a => a.status === "Present").length;
  const absentDays = attendance.filter(a => a.status === "Absent").length;
  const halfDays = attendance.filter(a => a.status === "Half Day").length;
  const leaveDays = attendance.filter(a => a.status === "On Leave" || a.status === "Paid Leave" || a.status === "Unpaid Leave").length;
  const paidLeaveDays = attendance.filter(a => a.status === "Paid Leave").length;
  const unpaidLeaveDays = attendance.filter(a => a.status === "Unpaid Leave").length;
  
  const paidLeaveBalance = 1 - paidLeaveDays;
  
  const perDaySalary = emp.basicSalary / daysInMonth;
  // Unpaid leave and absent days are deducted; Paid leave is NOT deducted
  const absentDeduction = Math.round((absentDays + unpaidLeaveDays) * perDaySalary);
  const halfDayDeduction = Math.round(halfDays * (perDaySalary / 2));
  
  const totalEarnings = emp.basicSalary + hra + travelAllowance + bonusIncentive;
  const totalDeductions = pf + tax + absentDeduction + halfDayDeduction;
  const netSalary = totalEarnings - totalDeductions;
  
  return {
    id: crypto.randomUUID(),
    employeeId,
    employeeCode: emp.employeeCode,
    employeeName: emp.name,
    department: emp.department,
    designation: emp.designation,
    joiningDate: emp.joiningDate,
    month,
    year,
    basicSalary: emp.basicSalary,
    totalDays: daysInMonth,
    presentDays: presentDays + halfDays * 0.5 + paidLeaveDays,
    absentDays,
    halfDays,
    leaveDays,
    paidLeaveDays,
    unpaidLeaveDays,
    paidLeaveBalance: Math.max(0, paidLeaveBalance),
    hra,
    travelAllowance,
    bonusIncentive,
    pf,
    tax,
    absentDeduction,
    halfDayDeduction,
    totalEarnings,
    totalDeductions,
    netSalary,
    generatedAt: new Date().toISOString(),
  };
}

export function savePayslip(payslip: Payslip) {
  const payslips = get<Payslip>(STORAGE_KEYS.payslips);
  set(STORAGE_KEYS.payslips, [...payslips.filter(p => !(p.employeeId === payslip.employeeId && p.month === payslip.month && p.year === payslip.year)), payslip]);
}

export function getPayslip(employeeId: string, month: number, year: number): Payslip | undefined {
  return get<Payslip>(STORAGE_KEYS.payslips).find(p => p.employeeId === employeeId && p.month === month && p.year === year);
}

// FINAL SETTLEMENT
export function calculateFinalSettlement(employeeId: string, startDate: string, endDate: string, hra: number, travelAllowance: number, bonusIncentive: number, pf: number, tax: number): Payslip | null {
  const emp = getEmployees().find(e => e.id === employeeId);
  if (!emp) return null;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const month = start.getMonth() + 1;
  const year = start.getFullYear();
  const daysInMonth = new Date(year, month, 0).getDate();

  // Count calendar days in the period (inclusive)
  const periodDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  // Fetch attendance records within the date range
  const allAttendance = get<AttendanceRecord>(STORAGE_KEYS.attendance);
  const records = allAttendance.filter(a => a.employeeId === employeeId && a.date >= startDate && a.date <= endDate);

  const presentDays = records.filter(a => a.status === "Present").length;
  const absentDays = records.filter(a => a.status === "Absent").length;
  const halfDays = records.filter(a => a.status === "Half Day").length;
  const leaveDays = records.filter(a => a.status === "On Leave" || a.status === "Paid Leave" || a.status === "Unpaid Leave").length;
  const paidLeaveDays = records.filter(a => a.status === "Paid Leave").length;
  const unpaidLeaveDays = records.filter(a => a.status === "Unpaid Leave").length;

  const perDaySalary = emp.basicSalary / daysInMonth;
  const effectiveWorkedDays = presentDays + (halfDays * 0.5) + paidLeaveDays;

  // Pro-rate salary based on worked days
  const earnedBasic = Math.round(effectiveWorkedDays * perDaySalary);
  const totalEarnings = earnedBasic + hra + travelAllowance + bonusIncentive;
  const totalDeductions = pf + tax;
  const netSalary = totalEarnings - totalDeductions;

  return {
    id: crypto.randomUUID(),
    employeeId,
    employeeCode: emp.employeeCode,
    employeeName: emp.name,
    department: emp.department,
    designation: emp.designation,
    joiningDate: emp.joiningDate,
    month,
    year,
    basicSalary: emp.basicSalary,
    totalDays: periodDays,
    presentDays: effectiveWorkedDays,
    absentDays,
    halfDays,
    leaveDays,
    paidLeaveDays,
    unpaidLeaveDays,
    paidLeaveBalance: Math.max(0, 1 - paidLeaveDays),
    hra,
    travelAllowance,
    bonusIncentive,
    pf,
    tax,
    absentDeduction: 0,
    halfDayDeduction: 0,
    totalEarnings,
    totalDeductions,
    netSalary,
    generatedAt: new Date().toISOString(),
    isFinalSettlement: true,
    periodStartDate: startDate,
    periodEndDate: endDate,
    workedDays: effectiveWorkedDays,
  };
}

// DASHBOARD
export function getDashboardSummary() {
  const employees = getActiveEmployees();
  const today = new Date().toISOString().split("T")[0];
  const todayAttendance = get<AttendanceRecord>(STORAGE_KEYS.attendance).filter(a => a.date === today && a.status === "Present").length;
  const pendingLeaves = getLeaves().filter(l => l.status === "Pending").length;
  const recentApplicants = get<Applicant>(STORAGE_KEYS.applicants).slice(-5).reverse();
  
  return {
    totalEmployees: employees.length,
    todayAttendance,
    pendingLeaves,
    recentApplicants,
  };
}
