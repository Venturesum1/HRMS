import { useState, useEffect, useRef } from "react";
import Layout from "@/components/Layout";
import { getActiveEmployees, getEmployees, calculatePayslip, calculateFinalSettlement, savePayslip } from "@/store/hrmsStore";
import { Employee, Payslip } from "@/types/hrms";
import { FileText, Printer, Download, UserMinus } from "lucide-react";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function PayslipPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmp, setSelectedEmp] = useState("");
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [hra, setHra] = useState(0);
  const [travel, setTravel] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [pf, setPf] = useState(0);
  const [tax, setTax] = useState(0);
  const [payslip, setPayslip] = useState<Payslip | null>(null);
  const payslipRef = useRef<HTMLDivElement>(null);

  // Final Settlement state
  const [isFinalSettlement, setIsFinalSettlement] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    setEmployees(isFinalSettlement ? getEmployees() : getActiveEmployees());
  }, [isFinalSettlement]);

  const handleGenerate = () => {
    if (!selectedEmp) return;
    let result: Payslip | null = null;

    if (isFinalSettlement) {
      if (!startDate || !endDate) return;
      result = calculateFinalSettlement(selectedEmp, startDate, endDate, hra, travel, bonus, pf, tax);
    } else {
      result = calculatePayslip(selectedEmp, month, year, hra, travel, bonus, pf, tax);
    }

    if (result) {
      setPayslip(result);
      savePayslip(result);
    }
  };

  const handlePrint = () => window.print();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  };

  const formatCurrency = (n: number) => n.toLocaleString("en-IN");

  return (
    <Layout>
      <h2 className="text-2xl font-bold text-foreground mb-6">Payslip Generator</h2>

      {/* Final Settlement Toggle */}
      <div className="stat-card mb-4">
        <label className="flex items-center gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={isFinalSettlement}
            onChange={e => { setIsFinalSettlement(e.target.checked); setPayslip(null); setSelectedEmp(""); }}
            className="w-5 h-5 rounded border-input accent-destructive"
          />
          <UserMinus size={18} className="text-destructive" />
          <span className="text-sm font-semibold text-foreground">Final Settlement (Employee Leaving)</span>
          <span className="text-xs text-muted-foreground ml-2">— Generate payslip for a custom date range</span>
        </label>
      </div>

      {/* Input Form */}
      <div className="stat-card mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-1">Employee</label>
            <select value={selectedEmp} onChange={e => setSelectedEmp(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent">
              <option value="">Select Employee</option>
              {employees.map(em => <option key={em.id} value={em.id}>{em.name} ({em.employeeCode})</option>)}
            </select>
          </div>

          {isFinalSettlement ? (
            <>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Start Date</label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">End Date (Last Working Day)</label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Month</label>
                <select value={month} onChange={e => setMonth(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
                  {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">Year</label>
                <input type="number" value={year} onChange={e => setYear(Number(e.target.value))} min={2020} max={2030}
                  className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none w-24" />
              </div>
            </>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
          <div><label className="text-sm font-medium text-foreground block mb-1">HRA (₹)</label>
            <input type="number" value={hra} onChange={e => setHra(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
          <div><label className="text-sm font-medium text-foreground block mb-1">Travel Allow (₹)</label>
            <input type="number" value={travel} onChange={e => setTravel(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
          <div><label className="text-sm font-medium text-foreground block mb-1">Bonus/Incentive (₹)</label>
            <input type="number" value={bonus} onChange={e => setBonus(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
          <div><label className="text-sm font-medium text-foreground block mb-1">PF (₹)</label>
            <input type="number" value={pf} onChange={e => setPf(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
          <div><label className="text-sm font-medium text-foreground block mb-1">Tax (₹)</label>
            <input type="number" value={tax} onChange={e => setTax(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
        </div>
        <button onClick={handleGenerate} className={`flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-sm hover:opacity-90 ${isFinalSettlement ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}>
          <FileText size={16} /> {isFinalSettlement ? "Generate Final Settlement" : "Generate Payslip"}
        </button>
      </div>

      {/* Payslip Display */}
      {payslip && (
        <>
          <div className="flex gap-3 mb-4 justify-end">
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input text-foreground text-sm hover:bg-secondary">
              <Printer size={16} /> Print
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90">
              <Download size={16} /> Download PDF
            </button>
          </div>

          <div ref={payslipRef} className="payslip-box" style={{ fontFamily: "'Inter', sans-serif" }}>
            {/* Top accent bar */}
            <div className="payslip-accent-bar h-2 -mx-8 -mt-8 mb-6 rounded-t" />

            {/* Header */}
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-2xl font-black text-[hsl(var(--payslip-header))]">
                WEB<span className="text-[hsl(var(--payslip-accent))]">TECH</span>99
              </h1>
              <div className="text-center">
                <h2 className="text-2xl font-black tracking-wider text-[hsl(var(--payslip-header))] uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {payslip.isFinalSettlement ? "Final Settlement Slip" : "Salary Slip"}
                </h2>
                {payslip.isFinalSettlement && (
                  <span className="text-xs font-bold text-destructive uppercase tracking-widest">Full & Final</span>
                )}
              </div>
              <div className="text-right text-sm">
                {payslip.isFinalSettlement ? (
                  <>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">Period</span><span className="font-semibold text-foreground">{formatDate(payslip.periodStartDate!)} – {formatDate(payslip.periodEndDate!)}</span></div>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">Working Days</span><span className="font-semibold text-foreground">{payslip.totalDays}</span></div>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">Days Worked</span><span className="font-semibold text-foreground">{payslip.workedDays}</span></div>
                  </>
                ) : (
                  <>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">Pay Period</span><span className="font-semibold text-foreground">{MONTHS[payslip.month - 1]} {payslip.year}</span></div>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">Start Date</span><span className="font-semibold text-foreground">01 {MONTHS[payslip.month - 1].substring(0, 3)} {payslip.year}</span></div>
                    <div className="flex justify-between gap-6"><span className="text-muted-foreground">End Date</span><span className="font-semibold text-foreground">{payslip.totalDays} {MONTHS[payslip.month - 1].substring(0, 3)} {payslip.year}</span></div>
                  </>
                )}
              </div>
            </div>

            {/* Dividers */}
            <div className="border-t-2 border-foreground mb-1" />
            <div className="border-t-2 border-[hsl(var(--payslip-accent))] mb-6" />

            {/* Employee Info + Salary Details */}
            <div className="grid grid-cols-2 gap-8 mb-6">
              <div>
                <h3 className="text-sm font-extrabold text-foreground uppercase tracking-wider mb-3">Employee Information</h3>
                <table className="w-full border border-foreground">
                  <tbody>
                    {[
                      ["Employee Name", payslip.employeeName],
                      ["Employee NIP/ID", payslip.employeeCode],
                      ["Department", payslip.department],
                      ["Position", payslip.designation],
                      ["Join Date", formatDate(payslip.joiningDate)],
                      ...(payslip.isFinalSettlement ? [["Last Working Day", formatDate(payslip.periodEndDate!)]] : []),
                    ].map(([label, val]) => (
                      <tr key={label} className="border-b border-foreground">
                        <td className="p-2 text-sm text-muted-foreground border-r border-foreground">{label}</td>
                        <td className="p-2 text-sm font-medium text-foreground">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-sm font-extrabold text-foreground uppercase tracking-wider mb-3">
                  {payslip.isFinalSettlement ? "Settlement Details" : "Salary Details"}
                </h3>
                <table className="w-full border border-foreground">
                  <tbody>
                    {[
                      ["Basic Salary (Monthly)", formatCurrency(payslip.basicSalary)],
                      ["Bonus/Incentive", payslip.bonusIncentive > 0 ? formatCurrency(payslip.bonusIncentive) : "--"],
                      [payslip.isFinalSettlement ? "Period Days" : "Total Days", String(payslip.totalDays)],
                      ["Present Days", String(payslip.presentDays)],
                      ["Leaves", String(payslip.leaveDays)],
                      ["Paid Leave", String(payslip.paidLeaveDays)],
                      ["Unpaid Leave", String(payslip.unpaidLeaveDays)],
                    ].map(([label, val]) => (
                      <tr key={label} className="border-b border-foreground">
                        <td className="p-2 text-sm text-muted-foreground border-r border-foreground">{label}</td>
                        <td className="p-2 text-sm font-semibold text-foreground text-right">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Salary Summary + Net Salary */}
            <div className="grid grid-cols-2 gap-8 mb-6">
              <div>
                <h3 className="text-sm font-extrabold text-foreground uppercase tracking-wider mb-3">Salary Summary</h3>
                <table className="w-full border border-foreground">
                  <tbody>
                    <tr className="border-b border-foreground">
                      <td className="p-2 text-sm text-muted-foreground border-r border-foreground">
                        {payslip.isFinalSettlement ? "Earned Salary (Pro-Rated)" : "Total Salary"}
                      </td>
                      <td className="p-2 text-sm font-semibold text-foreground text-right">{formatCurrency(payslip.totalEarnings)}</td>
                    </tr>
                    <tr className="border-b border-foreground">
                      <td className="p-2 text-sm text-muted-foreground border-r border-foreground">Total Deductions</td>
                      <td className="p-2 text-sm font-semibold text-foreground text-right">{payslip.totalDeductions > 0 ? formatCurrency(payslip.totalDeductions) : "--"}</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-sm text-muted-foreground border-r border-foreground">
                        {payslip.isFinalSettlement ? "Final Settlement Amount" : "Net Salary Received"}
                      </td>
                      <td className="p-2 text-sm font-bold text-foreground text-right">{formatCurrency(payslip.netSalary)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex items-end">
                <div className="payslip-net-bar w-full px-4 py-3 rounded flex items-center justify-between text-[hsl(var(--primary-foreground))]">
                  <span className="text-base font-bold">{payslip.isFinalSettlement ? "Final Amount Payable" : "Net Salary Received"}</span>
                  <span className="text-lg font-black">Rs. {formatCurrency(payslip.netSalary)}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-8 mb-2">
              <p className="text-sm italic text-muted-foreground">
                {payslip.isFinalSettlement
                  ? "This is a system generated final settlement slip — no signature required"
                  : "This is system generated payslip no signature required"}
              </p>
            </div>
            <div className="payslip-accent-bar h-2 -mx-8 -mb-8 rounded-b" />
          </div>
        </>
      )}
    </Layout>
  );
}
