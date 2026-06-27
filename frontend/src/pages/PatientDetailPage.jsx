import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../api/axios.js";
import Card from "../components/ui/Card.jsx";

export default function PatientDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  useEffect(() => { api.get(`/patients/${id}`).then((r) => setData(r.data)); }, [id]);
  if (!data) return <p>Loading...</p>;

  return (
    <div className="space-y-4">
      <Card title="Profile">
        <p><strong>Name:</strong> {data.patient.fullName}</p>
        <p><strong>Age:</strong> {data.patient.age}</p>
        <p><strong>Gender:</strong> {data.patient.gender}</p>
        <p><strong>Contact:</strong> {data.patient.contact}</p>
        <p><strong>Address:</strong> {data.patient.address}</p>
        <p><strong>Medical History:</strong> {data.patient.medicalHistory || "N/A"}</p>
      </Card>
      <Card title="Visit History">
        <div className="space-y-2">{data.records.map((r) => <div className="rounded-lg border border-slate-200 p-3 text-sm" key={r.id}><p className="font-medium">{r.diagnosis}</p><p className="text-slate-500">Doctor: {r.doctor?.name}</p><p className="text-slate-500">Date: {new Date(r.visitDate).toLocaleString()}</p></div>)}</div>
      </Card>
    </div>
  );
}
