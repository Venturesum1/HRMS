import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { getJobs, addJob, getApplicants, addApplicant, updateApplicantStatus } from "@/store/hrmsStore";
import { Job, Applicant, DEPARTMENTS } from "@/types/hrms";
import { Plus, X, ChevronRight } from "lucide-react";

export default function Recruitment() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [showAppForm, setShowAppForm] = useState(false);
  const [jobForm, setJobForm] = useState({ title: "", department: "IT", description: "", lastDate: "", status: "open" as "open" | "closed" });
  const [appForm, setAppForm] = useState({ name: "", email: "", phone: "", resumeLink: "", status: "Applied" as Applicant["status"] });

  const refresh = () => setJobs(getJobs());
  useEffect(refresh, []);

  const selectJob = (job: Job) => { setSelectedJob(job); setApplicants(getApplicants(job.id)); };

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    addJob(jobForm);
    setShowJobForm(false);
    setJobForm({ title: "", department: "IT", description: "", lastDate: "", status: "open" });
    refresh();
  };

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    addApplicant({ ...appForm, jobId: selectedJob.id });
    setShowAppForm(false);
    setAppForm({ name: "", email: "", phone: "", resumeLink: "", status: "Applied" });
    setApplicants(getApplicants(selectedJob.id));
  };

  const handleStatusChange = (id: string, status: Applicant["status"]) => {
    updateApplicantStatus(id, status);
    if (selectedJob) setApplicants(getApplicants(selectedJob.id));
  };

  const statusColors: Record<string, string> = {
    Applied: "bg-secondary text-secondary-foreground",
    Shortlisted: "bg-info/20 text-info",
    Interviewed: "bg-warning/20 text-warning",
    Selected: "bg-success/20 text-success",
    Rejected: "bg-destructive/20 text-destructive",
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Recruitment</h2>
        <button onClick={() => setShowJobForm(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90">
          <Plus size={16} /> Post Job
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Jobs list */}
        <div className="stat-card">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Job Postings</h3>
          <div className="space-y-2">
            {jobs.map(j => (
              <button key={j.id} onClick={() => selectJob(j)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedJob?.id === j.id ? "border-accent bg-accent/5" : "border-border hover:bg-secondary/50"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{j.title}</span>
                  <ChevronRight size={14} className="text-muted-foreground" />
                </div>
                <span className="text-xs text-muted-foreground">{j.department} · {j.status}</span>
              </button>
            ))}
            {jobs.length === 0 && <p className="text-sm text-muted-foreground">No jobs posted yet</p>}
          </div>
        </div>

        {/* Applicants */}
        <div className="lg:col-span-2 stat-card">
          {selectedJob ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{selectedJob.title}</h3>
                  <p className="text-sm text-muted-foreground">{selectedJob.department} · Deadline: {selectedJob.lastDate}</p>
                </div>
                <button onClick={() => setShowAppForm(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90">
                  <Plus size={14} /> Add Applicant
                </button>
              </div>
              <table className="w-full">
                <thead><tr className="table-header">
                  <th className="p-3 text-left">Name</th><th className="p-3 text-left">Email</th><th className="p-3 text-left">Status</th><th className="p-3 text-left">Action</th>
                </tr></thead>
                <tbody>
                  {applicants.map(a => (
                    <tr key={a.id} className="border-b border-border">
                      <td className="p-3 text-sm font-medium text-foreground">{a.name}</td>
                      <td className="p-3 text-sm text-muted-foreground">{a.email}</td>
                      <td className="p-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[a.status] || ""}`}>{a.status}</span></td>
                      <td className="p-3">
                        <select value={a.status} onChange={e => handleStatusChange(a.id, e.target.value as Applicant["status"])}
                          className="text-xs px-2 py-1 rounded border border-input bg-card text-foreground outline-none">
                          {["Applied", "Shortlisted", "Interviewed", "Selected", "Rejected"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {applicants.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-sm text-muted-foreground">No applicants yet</td></tr>}
                </tbody>
              </table>
            </>
          ) : (
            <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">Select a job posting to view applicants</div>
          )}
        </div>
      </div>

      {/* Job Form Modal */}
      {showJobForm && (
        <div className="fixed inset-0 bg-foreground/30 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">Post New Job</h3>
              <button onClick={() => setShowJobForm(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddJob} className="space-y-4">
              <div><label className="text-sm font-medium text-foreground block mb-1">Job Title</label>
                <input required value={jobForm.title} onChange={e => setJobForm({...jobForm, title: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Department</label>
                <select value={jobForm.department} onChange={e => setJobForm({...jobForm, department: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none">
                  {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Description</label>
                <textarea required value={jobForm.description} onChange={e => setJobForm({...jobForm, description: e.target.value})} rows={3} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Last Date</label>
                <input required type="date" value={jobForm.lastDate} onChange={e => setJobForm({...jobForm, lastDate: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowJobForm(false)} className="px-4 py-2 rounded-lg border border-input text-foreground text-sm hover:bg-secondary">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">Post Job</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Applicant Form Modal */}
      {showAppForm && (
        <div className="fixed inset-0 bg-foreground/30 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-foreground">Add Applicant</h3>
              <button onClick={() => setShowAppForm(false)} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddApp} className="space-y-4">
              <div><label className="text-sm font-medium text-foreground block mb-1">Name</label>
                <input required value={appForm.name} onChange={e => setAppForm({...appForm, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Email</label>
                <input required type="email" value={appForm.email} onChange={e => setAppForm({...appForm, email: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Phone</label>
                <input required value={appForm.phone} onChange={e => setAppForm({...appForm, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div><label className="text-sm font-medium text-foreground block mb-1">Resume Link</label>
                <input value={appForm.resumeLink} onChange={e => setAppForm({...appForm, resumeLink: e.target.value})} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-foreground text-sm outline-none focus:ring-2 focus:ring-accent" /></div>
              <div className="flex gap-3 justify-end">
                <button type="button" onClick={() => setShowAppForm(false)} className="px-4 py-2 rounded-lg border border-input text-foreground text-sm hover:bg-secondary">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
