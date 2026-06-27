import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import api from "../api/axios.js";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import FormInput from "../components/ui/FormInput.jsx";
import useAuth from "../utils/useAuth.js";

export default function RecordsPage() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ patient: "", diagnosis: "", prescription: "", notes: "", labReport: null });

  const load = async () => {
    const [r, p] = await Promise.all([api.get("/records"), api.get("/patients")]);
    setRecords(r.data);
    setPatients(p.data);
  };
  useEffect(() => { load(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("patient", form.patient);
      fd.append("doctor", user.id);
      fd.append("diagnosis", form.diagnosis);
      if (form.prescription) fd.append("prescription", form.prescription);
      if (form.notes) fd.append("notes", form.notes);
      if (form.labReport) fd.append("labReport", form.labReport);
      await api.post("/records/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setForm({ patient: "", diagnosis: "", prescription: "", notes: "", labReport: null });
      toast.success("Record added");
      load();
    } catch {
      toast.error("Could not create record");
    }
  };

  const base = (import.meta.env.VITE_API_BASE_URL || "").replace("/api", "");
  const canCreate = user?.role === "doctor" || user?.role === "admin";

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      {canCreate ? <Card title="Add Medical Record"><form className="space-y-3" onSubmit={create}><div><label className="label">Patient</label><select className="input" required value={form.patient} onChange={(e) => setForm((s) => ({ ...s, patient: e.target.value }))}><option value="">Select patient</option>{patients.map((p) => <option key={p.id} value={p.id}>{p.fullName}</option>)}</select></div><FormInput label="Diagnosis" required value={form.diagnosis} onChange={(e) => setForm((s) => ({ ...s, diagnosis: e.target.value }))} /><FormInput label="Prescription" value={form.prescription} onChange={(e) => setForm((s) => ({ ...s, prescription: e.target.value }))} /><FormInput label="Notes" value={form.notes} onChange={(e) => setForm((s) => ({ ...s, notes: e.target.value }))} /><div><label className="label">Lab Report (PDF/Image)</label><input className="input" type="file" accept=".pdf,image/*" onChange={(e) => setForm((s) => ({ ...s, labReport: e.target.files?.[0] || null }))} /></div><Button className="w-full" type="submit">Save Record</Button></form></Card> : null}
      <Card title="Records">
        <div className="space-y-2">{records.map((r) => <div className="rounded-lg border border-slate-200 p-3 text-sm" key={r.id}><p className="font-medium">{r.patient?.fullName} - {r.diagnosis}</p><p className="text-slate-500">Doctor: {r.doctor?.name}</p><p className="text-slate-500">Date: {new Date(r.visitDate).toLocaleString()}</p>{r.labReportPath ? <a className="text-brand-700 underline" target="_blank" rel="noreferrer" href={`${base}${r.labReportPath}`}>View Lab Report</a> : null}</div>)}</div>
      </Card>
    </div>
  );
}
