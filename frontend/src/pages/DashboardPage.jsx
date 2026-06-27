import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from "chart.js";

import api from "../api/axios.js";
import Card from "../components/ui/Card.jsx";
import Skeleton from "../components/ui/Skeleton.jsx";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function DashboardPage() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get("/dashboard/summary").then((r) => setData(r.data)); }, []);
  if (!data) return <div className="grid gap-4 md:grid-cols-3"><Skeleton className="h-24" /><Skeleton className="h-24" /><Skeleton className="h-24" /></div>;

  const chartData = {
    labels: data.monthlyTrend.map((x) => month[x.month - 1]),
    datasets: [{ label: "Visits", data: data.monthlyTrend.map((x) => x.count), backgroundColor: "#2b88ff" }]
  };
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Total Patients"><p className="text-3xl font-semibold">{data.totalPatients}</p></Card>
        <Card title="Appointments Today"><p className="text-3xl font-semibold">{data.appointmentsToday}</p></Card>
        <Card title="Recent Records"><p className="text-3xl font-semibold">{data.recentRecords.length}</p></Card>
      </div>
      <Card title="Monthly Visit Trend"><Bar data={chartData} /></Card>
      <Card title="Recent Records">
        <div className="space-y-2">{data.recentRecords.map((r) => <div className="rounded-lg border border-slate-200 p-3 text-sm" key={r.id}><p className="font-medium">{r.patient?.fullName} - {r.diagnosis}</p><p className="text-slate-500">By {r.doctor?.name}</p></div>)}</div>
      </Card>
    </div>
  );
}
