import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { getActiveEmployees, markAttendance, getAttendance, getLeaves, applyLeave, updateLeaveStatus, getPaidLeaveCount } from "@/store/hrmsStore";
import { Employee, AttendanceRecord, LeaveRequest, DEPARTMENTS } from "@/types/hrms";
import { CalendarCheck, Plus, X, Check, XCircle } from "lucide-react";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function Attendance() {
  const [tab, setTab] = useState<"mark" | "report" | "leave">("mark");
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [marks, setMarks] = useState<Record<string, AttendanceRecord["status"]>>({});
  const [reportMonth, setReportMonth] = useState(new Date().getMonth() + 1);
  const [reportYear, setReportYear] = useState(new Date().getFullYear());
  const [reportData, setReportData] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveForm, setLeaveForm] = useState({ employeeId: "", leaveType: "Casual" as LeaveRequest["leaveType"], fromDate: "", toDate: "", reason: "" });
  const [leaveMsg, setLeaveMsg] = useState("");

  useEffect(() => { setEmployees(getActiveEmployees()); }, []);

  useEffect(() => {
    if (tab === "mark") {
      const existing = getAttendance(new Date(date).getMonth() + 1, new Date(date).getFullYear());
      const dayRecords = existing.filter(r => r.date === date);
      const m: Record<string, AttendanceRecord["status"]> = {};
      employees.forEach(e => {
        const rec = dayRecords.find(r => r.employeeId === e.id);
        m[e.id] = rec?.status || "Present";
      });
      setMarks(m);
    }
  }, [date, employees, tab]);

  useEffect(() => {
    if (tab === "report") setReportData(getAttendance(reportMonth, reportYear));
    if (tab === "leave") setLeaves(getLeaves());
  }, [tab, reportMonth, reportYear]);

  const handleMarkSubmit = () => {
    const d = new Date(date);
    const records = employees.map(e => ({
      employeeId: e.id, employeeCode: e.employeeCode, date, status: marks[e.id] || "Present" as AttendanceRecord["status"],
      month: d.getMonth() + 1, year: d.getFullYear(),
    }));
    markAttendance(records);
    alert("Attendance saved!");
  };

  const handleLeaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(em => em.id === leaveForm.employeeId);
    if (!emp) return;
    const from = new Date(leaveForm.fromDate);
    const to = new Date(leaveForm.toDate);
    const days = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    const result = applyLeave({
      employeeId: emp.id, employeeCode: emp.employeeCode, employeeName: emp.name,
      leaveType: leaveForm.leaveType, fromDate: leaveForm.fromDate, toDate: leaveForm.toDate,
      numberOfDays: days, reason: leaveForm.reason, status: "Pending",
      month: from.getMonth() + 1, year: from.getFullYear(),
    });
    setLeaveMsg(result.message);
    if (result.success) {
      setShowLeaveForm(false);
      setLeaves(getLeaves());
      setLeaveForm({ employeeId: "", leaveType: "Casual", fromDate: "", toDate: "", reason: "" });
    }
  };

  const handleLeaveAction = (id: string, status: "Approved" | "Rejected") => {
    updateLeaveStatus(id, status);
    setLeaves(getLeaves());
  };

  const daysInMonth = new Date(reportYear, reportMonth, 0).getDate();
  const dayNumbers = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getStatusCell = (empId: string, day: number) => {
    const dateStr = `${reportYear}-${String(reportMonth).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const rec = reportData.find(r => r.employeeId === empId && r.date === dateStr);
    if (!rec) return <span className="text-muted-foreground">-</span>;
    const colors: Record<string, string> = { Present: "text-success font-bold", Absent: "text-destructive font-bold", "Half Day": "text-warning font-bold", "On Leave": "text-info font-bold", "Paid Leave": "text-info font-bold", "Unpaid Leave": "text-destructive font-bold" };
    const labels: Record<string, string> = { Present: "P", Absent: "A", "Half Day": "H", "On Leave": "L", "Paid Leave": "PL", "Unpaid Leave": "UL" };
    return <span className={colors[rec.status] || ""}>{labels[rec.status] || "-"}</span>;
  };

  const getMonthSummary = (empId: string) => {
    const records = reportData.filter(r => r.employeeId === empId);
    const emp = employees.find(e => e.id === empId);
    const basicSalary = emp?.basicSalary || 0;
    const perDay = basicSalary / daysInMonth;

    const present = records.filter(r => r.status === "Present").length;
    const absent = records.filter(r => r.status === "Absent").length;
    const halfDay = records.filter(r => r.status === "Half Day").length;
    const leave = records.filter(r => r.status === "On Leave").length;
    const paidLeave = records.filter(r => r.status === "Paid Leave").length;
    const unpaidLeave = records.filter(r => r.status === "Unpaid Leave").length;

    const absentDeduction = Math.round((absent + unpaidLeave) * perDay);
    const halfDayDeduction = Math.round(halfDay * (perDay / 2));
    const totalDeduction = absentDeduction + halfDayDeduction;
    const payable = basicSalary - totalDeduction;

    return { present, absent, halfDay, leave, paidLeave, unpaidLeave, basicSalary, perDay, absentDeduction, halfDayDeduction, totalDeduction, payable };
  };

  const tabs = [
    { key: "mark", label: "Mark Attendance" },
    { key: "report", label: "Monthly Report" },
    { key: "leave", label: "Leave Management" },
  ] as const;

  return (
    <Layout>
      <h2 className="text-2xl font-bold text-foreground mb-6">Attendance & Leave</h2>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-secondary rounded-lg p-1 w-fit">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === t.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Mark Attendance */}
      {tab === "mark" && (
        <div className="stat-card">
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium text-foreground">Date:</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)}
              className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <table className="w-full">
            <thead><tr className="table-header">
              <th className="p-3 text-left">Code</th><th className="p-3 text-left">Name</th><th className="p-3 text-left">Department</th><th className="p-3 text-left">Status</th>
            </tr></thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id} className="border-b border-border">
                  <td className="p-3 text-sm font-mono text-foreground">{emp.employeeCode}</td>
                  <td className="p-3 text-sm font-medium text-foreground">{emp.name}</td>
                  <td className="p-3 text-sm text-muted-foreground">{emp.department}</td>
                  <td className="p-3">
                    <select value={marks[emp.id] || "Present"} onChange={e => setMarks({...marks, [emp.id]: e.target.value as AttendanceRecord["status"]})}
                      className="px-3 py-1.5 rounded-lg border border-input bg-card text-foreground text-sm outline-none">
                      <option value="Present">Present</option><option value="Absent">Absent</option>
                      <option value="Half Day">Half Day</option><option value="Paid Leave">Paid Leave</option><option value="Unpaid Leave">Unpaid Leave</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex justify-end">
            <button onClick={handleMarkSubmit} className="flex items-center gap-2 px-6 py-2 rounded-lg bg-success text-success-foreground font-medium text-sm hover:opacity-90">
              <CalendarCheck size={16} /> Save Attendance
            </button>
          </div>
        </div>
      )}

      {/* Monthly Report */}
      {tab === "report" && (
        <div className="stat-card overflow-x-auto">
          <div className="flex items-center gap-4 mb-6">
            <select value={reportMonth} onChange={e => setReportMonth(Number(e.target.value))}
              className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
            <input type="number" value={reportYear} onChange={e => setReportYear(Number(e.target.value))} min={2020} max={2030}
              className="px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none w-24" />
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="table-header">
                <th className="p-2 text-left sticky left-0 bg-primary z-10">Employee</th>
                {dayNumbers.map(d => <th key={d} className="p-2 text-center min-w-[28px]">{d}</th>)}
                <th className="p-2 text-center">P</th><th className="p-2 text-center">A</th><th className="p-2 text-center">H</th><th className="p-2 text-center">L</th><th className="p-2 text-center">PL</th><th className="p-2 text-center">UL</th>
                <th className="p-2 text-center bg-accent/20">Basic ₹</th><th className="p-2 text-center bg-accent/20">Per Day ₹</th><th className="p-2 text-center bg-destructive/20">Deduction ₹</th><th className="p-2 text-center bg-success/20">Payable ₹</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => {
                const s = getMonthSummary(emp.id);
                return (
                  <tr key={emp.id} className="border-b border-border">
                    <td className="p-2 text-foreground font-medium whitespace-nowrap sticky left-0 bg-card z-10">{emp.name}</td>
                    {dayNumbers.map(d => <td key={d} className="p-2 text-center">{getStatusCell(emp.id, d)}</td>)}
                    <td className="p-2 text-center font-bold text-success">{s.present}</td>
                    <td className="p-2 text-center font-bold text-destructive">{s.absent}</td>
                    <td className="p-2 text-center font-bold text-warning">{s.halfDay}</td>
                    <td className="p-2 text-center font-bold text-info">{s.leave}</td>
                    <td className="p-2 text-center font-bold text-info">{s.paidLeave}</td>
                    <td className="p-2 text-center font-bold text-destructive">{s.unpaidLeave}</td>
                    <td className="p-2 text-center font-semibold text-foreground bg-accent/10">₹{s.basicSalary.toLocaleString()}</td>
                    <td className="p-2 text-center text-muted-foreground bg-accent/10">₹{Math.round(s.perDay).toLocaleString()}</td>
                    <td className="p-2 text-center font-semibold text-destructive bg-destructive/10">₹{s.totalDeduction.toLocaleString()}</td>
                    <td className="p-2 text-center font-bold text-success bg-success/10">₹{s.payable.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Leave Management */}
      {tab === "leave" && (
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Leave Requests</h3>
            <button onClick={() => { setShowLeaveForm(true); setLeaveMsg(""); }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90">
              <Plus size={16} /> Apply Leave
            </button>
          </div>
          <table className="w-full">
            <thead><tr className="table-header">
              <th className="p-3 text-left">Employee</th><th className="p-3 text-left">Type</th><th className="p-3 text-left">From</th><th className="p-3 text-left">To</th>
              <th className="p-3 text-left">Days</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Actions</th>
            </tr></thead>
            <tbody>
              {leaves.map(l => (
                <tr key={l.id} className="border-b border-border">
                  <td className="p-3 text-sm font-medium text-foreground">{l.employeeName} ({l.employeeCode})</td>
                  <td className="p-3 text-sm text-muted-foreground">{l.leaveType}</td>
                  <td className="p-3 text-sm text-muted-foreground">{l.fromDate}</td>
                  <td className="p-3 text-sm text-muted-foreground">{l.toDate}</td>
                  <td className="p-3 text-sm text-foreground">{l.numberOfDays}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      l.status === "Approved" ? "bg-success/20 text-success" : l.status === "Rejected" ? "bg-destructive/20 text-destructive" : "bg-warning/20 text-warning"
                    }`}>{l.status}</span>
                  </td>
                  <td className="p-3">
                    {l.status === "Pending" && (
                      <div className="flex gap-1">
                        <button onClick={() => handleLeaveAction(l.id, "Approved")} className="p-1.5 rounded-md bg-success/10 text-success hover:bg-success/20"><Check size={14} /></button>
                        <button onClick={() => handleLeaveAction(l.id, "Rejected")} className="p-1.5 rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20"><XCircle size={14} /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {leaves.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-sm text-muted-foreground">No leave requests</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {/* Leave Form Modal */}
      {showLeaveForm && (
        <div className="fixed inset-0 bg-foreground/30 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">Apply Leave</h3>
              <button onClick={() => setShowLeaveForm(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
            </div>
            {leaveMsg && <p className="text-sm text-accent font-medium mb-3">{leaveMsg}</p>}
            <form onSubmit={handleLeaveSubmit} className="space-y-4">
              <div><label className="text-sm font-medium text-foreground block mb-1">Employee</label>
                <select required value={leaveForm.employeeId} onChange={e => setLeaveForm({...leaveForm, employeeId: e.target.value})}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
                  <option value="">Select Employee</option>
                  {employees.map(em => <option key={em.id} value={em.id}>{em.name} ({em.employeeCode})</option>)}
                </select>
                {leaveForm.employeeId && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Paid leave used this month: {getPaidLeaveCount(leaveForm.employeeId, new Date().getMonth() + 1, new Date().getFullYear())}/1
                  </p>
                )}
              </div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Leave Type</label>
                <select value={leaveForm.leaveType} onChange={e => setLeaveForm({...leaveForm, leaveType: e.target.value as LeaveRequest["leaveType"]})}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
                  <option value="Casual">Casual</option><option value="Sick">Sick</option><option value="Paid">Paid</option>
                </select></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-sm font-medium text-foreground block mb-1">From</label>
                  <input required type="date" value={leaveForm.fromDate} onChange={e => setLeaveForm({...leaveForm, fromDate: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">To</label>
                  <input required type="date" value={leaveForm.toDate} onChange={e => setLeaveForm({...leaveForm, toDate: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              </div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Reason</label>
                <textarea required value={leaveForm.reason} onChange={e => setLeaveForm({...leaveForm, reason: e.target.value})} rows={2} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowLeaveForm(false)} className="px-4 py-2 rounded-lg border border-input text-foreground text-sm hover:bg-secondary">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">Apply</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
