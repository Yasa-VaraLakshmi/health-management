import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import api from "../api/axios.js";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import FormInput from "../components/ui/FormInput.jsx";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ patient: "", doctor: "", scheduledAt: "", reason: "" });

  const load = async () => {
    const [a, p] = await Promise.all([api.get("/appointments"), api.get("/patients")]);
    setAppointments(a.data);
    setPatients(p.data);
  };
  useEffect(() => { load(); }, []);

  const doctors = Array.from(new Map(appointments.filter((x) => x.doctor?.id).map((x) => [x.doctor.id, x.doctor])).values());

  const create = async (e) => {
    e.preventDefault();
    try {
      await api.post("/appointments", form);
      setForm({ patient: "", doctor: "", scheduledAt: "", reason: "" });
      toast.success("Appointment created");
      load();
    } catch {
      toast.error("Could not create appointment");
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <Card title="Schedule Appointment">
        <form className="space-y-3" onSubmit={create}>
          <div><label className="label">Patient</label><select className="input" required value={form.patient} onChange={(e) => setForm((s) => ({ ...s, patient: e.target.value }))}><option value="">Select patient</option>{patients.map((p) => <option key={p.id} value={p.id}>{p.fullName}</option>)}</select></div>
          <div><label className="label">Doctor</label><select className="input" required value={form.doctor} onChange={(e) => setForm((s) => ({ ...s, doctor: e.target.value }))}><option value="">Select doctor</option>{doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></div>
          <FormInput label="Date & Time" type="datetime-local" required value={form.scheduledAt} onChange={(e) => setForm((s) => ({ ...s, scheduledAt: e.target.value }))} />
          <FormInput label="Reason" value={form.reason} onChange={(e) => setForm((s) => ({ ...s, reason: e.target.value }))} />
          <Button className="w-full" type="submit">Create</Button>
        </form>
      </Card>
      <Card title="Appointments">
        <div className="space-y-2">{appointments.map((a) => <div className="rounded-lg border border-slate-200 p-3 text-sm" key={a.id}><p className="font-medium">{a.patient?.fullName} with {a.doctor?.name}</p><p className="text-slate-500">{new Date(a.scheduledAt).toLocaleString()}</p><p className="text-slate-500">Status: {a.status}</p></div>)}</div>
      </Card>
    </div>
  );
}
