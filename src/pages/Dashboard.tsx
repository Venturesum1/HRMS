import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { getDashboardSummary } from "@/store/hrmsStore";
import { Users, CalendarCheck, Clock, Briefcase } from "lucide-react";

export default function Dashboard() {
  const [summary, setSummary] = useState({ totalEmployees: 0, todayAttendance: 0, pendingLeaves: 0, recentApplicants: [] as any[] });

  useEffect(() => { setSummary(getDashboardSummary()); }, []);

  const cards = [
    { label: "Total Employees", value: summary.totalEmployees, icon: Users, color: "bg-primary text-primary-foreground" },
    { label: "Today's Attendance", value: summary.todayAttendance, icon: CalendarCheck, color: "bg-success text-success-foreground" },
    { label: "Pending Leaves", value: summary.pendingLeaves, icon: Clock, color: "bg-warning text-warning-foreground" },
    { label: "Recent Applications", value: summary.recentApplicants.length, icon: Briefcase, color: "bg-info text-info-foreground" },
  ];

  return (
    <Layout>
      <h2 className="text-2xl font-bold text-foreground mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map(c => (
          <div key={c.label} className="stat-card animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${c.color}`}>
                <c.icon size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">{c.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="stat-card">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Applicants</h3>
        {summary.recentApplicants.length === 0 ? (
          <p className="text-muted-foreground text-sm">No recent applications</p>
        ) : (
          <table className="w-full">
            <thead><tr className="table-header"><th className="p-3 text-left">Name</th><th className="p-3 text-left">Email</th><th className="p-3 text-left">Status</th></tr></thead>
            <tbody>
              {summary.recentApplicants.map((a: any) => (
                <tr key={a.id} className="border-b border-border">
                  <td className="p-3 text-sm text-foreground">{a.name}</td>
                  <td className="p-3 text-sm text-muted-foreground">{a.email}</td>
                  <td className="p-3"><span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}
