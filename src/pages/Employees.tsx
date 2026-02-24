import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from "@/store/hrmsStore";
import { Employee, DEPARTMENTS } from "@/types/hrms";
import { Plus, Edit2, Trash2, Search, X } from "lucide-react";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState({ name: "", department: "IT", designation: "", joiningDate: "", contact: "", email: "", basicSalary: 0, employeeCode: "" });

  const refresh = () => setEmployees(getEmployees());
  useEffect(refresh, []);

  const filtered = employees
    .filter(e => e.status === "active")
    .filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase()) || e.employeeCode.toLowerCase().includes(search.toLowerCase()))
    .filter(e => !deptFilter || e.department === deptFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateEmployee(editing.id, { ...form, employeeCode: form.employeeCode || editing.employeeCode });
    } else {
      addEmployee(form);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ name: "", department: "IT", designation: "", joiningDate: "", contact: "", email: "", basicSalary: 0, employeeCode: "" });
    refresh();
  };

  const handleEdit = (emp: Employee) => {
    setEditing(emp);
    setForm({ name: emp.name, department: emp.department, designation: emp.designation, joiningDate: emp.joiningDate, contact: emp.contact, email: emp.email, basicSalary: emp.basicSalary, employeeCode: emp.employeeCode });
    setShowForm(true);
  };

  const handleDelete = (id: string) => { if (confirm("Mark employee as inactive?")) { deleteEmployee(id); refresh(); } };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Employees</h2>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ name: "", department: "IT", designation: "", joiningDate: "", contact: "", email: "", basicSalary: 0, employeeCode: "" }); }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity">
          <Plus size={16} /> Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or code..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-card text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" />
        </div>
        <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
          className="px-4 py-2 rounded-lg border border-input bg-card text-foreground text-sm outline-none">
          <option value="">All Departments</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="stat-card overflow-x-auto">
        <table className="w-full">
          <thead><tr className="table-header">
            <th className="p-3 text-left">Code</th><th className="p-3 text-left">Name</th><th className="p-3 text-left">Department</th>
            <th className="p-3 text-left">Designation</th><th className="p-3 text-left">Salary</th><th className="p-3 text-left">Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map(emp => (
              <tr key={emp.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="p-3 text-sm font-mono text-foreground">{emp.employeeCode}</td>
                <td className="p-3 text-sm font-medium text-foreground">{emp.name}</td>
                <td className="p-3 text-sm text-muted-foreground">{emp.department}</td>
                <td className="p-3 text-sm text-muted-foreground">{emp.designation}</td>
                <td className="p-3 text-sm text-foreground">₹{emp.basicSalary.toLocaleString()}</td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => handleEdit(emp)} className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground"><Edit2 size={14} /></button>
                  <button onClick={() => handleDelete(emp.id)} className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-foreground/30 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl shadow-2xl p-6 w-full max-w-lg animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">{editing ? "Edit Employee" : "Add Employee"}</h3>
              <button onClick={() => setShowForm(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {editing && (
                  <div><label className="text-sm font-medium text-foreground block mb-1">Employee Code</label>
                    <input required value={form.employeeCode} onChange={e => setForm({...form, employeeCode: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                )}
                <div><label className="text-sm font-medium text-foreground block mb-1">Full Name</label>
                  <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Department</label>
                  <select value={form.department} onChange={e => setForm({...form, department: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Designation</label>
                  <input required value={form.designation} onChange={e => setForm({...form, designation: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Date of Joining</label>
                  <input required type="date" value={form.joiningDate} onChange={e => setForm({...form, joiningDate: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Contact</label>
                  <input required value={form.contact} onChange={e => setForm({...form, contact: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Email</label>
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
                <div><label className="text-sm font-medium text-foreground block mb-1">Basic Salary (₹)</label>
                  <input required type="number" value={form.basicSalary} onChange={e => setForm({...form, basicSalary: Number(e.target.value)})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              </div>
              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg border border-input text-foreground text-sm hover:bg-secondary">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">{editing ? "Update" : "Add"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
