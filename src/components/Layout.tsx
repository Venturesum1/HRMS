import { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { LayoutDashboard, Users, Briefcase, CalendarCheck, FileText, FileSignature, LogOut } from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/recruitment", label: "Recruitment", icon: Briefcase },
  { to: "/attendance", label: "Attendance & Leave", icon: CalendarCheck },
  { to: "/payslip", label: "Payslip", icon: FileText },
  { to: "/letters", label: "Letter Generator", icon: FileSignature },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { logout } = useAuth();
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar flex flex-col shrink-0">
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-xl font-black tracking-tight text-sidebar-foreground">
            WEB<span className="text-sidebar-primary">TECH</span>99
          </h1>
          <p className="text-xs text-sidebar-foreground/50 mt-1">HRMS Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={location.pathname === to ? "sidebar-link-active" : "sidebar-link"}
            >
              <Icon size={18} />
              <span className="text-sm">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <button onClick={logout} className="sidebar-link w-full text-sidebar-primary hover:text-sidebar-primary">
            <LogOut size={18} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
