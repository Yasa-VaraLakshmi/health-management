import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

import api from "../api/axios.js";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import FormInput from "../components/ui/FormInput.jsx";
import useAuth from "../utils/useAuth.js";

const init = { fullName: "", age: "", gender: "male", contact: "", address: "", medicalHistory: "" };

export default function PatientsPage() {
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(init);
  const [patients, setPatients] = useState([]);
  const canManage = ["admin", "doctor", "receptionist"].includes(user?.role);

  const load = async () => {
    const { data } = await api.get("/patients", { params: query ? { q: query } : {} });
    setPatients(data);
  };
  useEffect(() => { load(); }, []);

  const createPatient = async (e) => {
    e.preventDefault();
    try {
      await api.post("/patients", { ...form, age: Number(form.age) });
      setForm(init);
      toast.success("Patient created");
      load();
    } catch {
      toast.error("Could not create patient");
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      {canManage ? <Card title="Add Patient"><form className="space-y-3" onSubmit={createPatient}><FormInput label="Name" required value={form.fullName} onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))} /><FormInput label="Age" type="number" required value={form.age} onChange={(e) => setForm((s) => ({ ...s, age: e.target.value }))} /><div><label className="label">Gender</label><select className="input" value={form.gender} onChange={(e) => setForm((s) => ({ ...s, gender: e.target.value }))}><option value="male">Male</option><option value="female">Female</option><option value="other">Other</option></select></div><FormInput label="Contact" required value={form.contact} onChange={(e) => setForm((s) => ({ ...s, contact: e.target.value }))} /><FormInput label="Address" required value={form.address} onChange={(e) => setForm((s) => ({ ...s, address: e.target.value }))} /><FormInput label="Medical History" value={form.medicalHistory} onChange={(e) => setForm((s) => ({ ...s, medicalHistory: e.target.value }))} /><Button className="w-full" type="submit">Save Patient</Button></form></Card> : null}
      <Card title="Patients">
        <div className="mb-3 flex gap-2"><input className="input" placeholder="Search by name or ID" value={query} onChange={(e) => setQuery(e.target.value)} /><Button onClick={load}>Search</Button></div>
        <div className="space-y-2">{patients.map((p) => <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3" key={p.id}><div><Link className="font-medium text-brand-900 hover:underline" to={`/patients/${p.id}`}>{p.fullName}</Link><p className="text-sm text-slate-500">{p.gender}, {p.age}</p></div></div>)}</div>
      </Card>
    </div>
  );
}
