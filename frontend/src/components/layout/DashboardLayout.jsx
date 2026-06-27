import { motion } from "framer-motion";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useAuth from "../../utils/useAuth.js";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/patients", label: "Patients" },
  { to: "/appointments", label: "Appointments" },
  { to: "/records", label: "Records" }
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const onLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-r border-slate-200 bg-white p-4">
        <h1 className="mb-6 text-xl font-semibold text-brand-900">MedLedger</h1>
        <nav className="space-y-2">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => `block rounded-lg px-3 py-2 text-sm ${isActive ? "bg-brand-100 text-brand-900" : "text-slate-600 hover:bg-slate-100"}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="p-4 md:p-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }} className="mb-6 flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-card">
          <div>
            <p className="text-sm text-slate-500">Signed in as</p>
            <p className="font-medium">{user?.name} ({user?.role})</p>
          </div>
          <button className="rounded-lg bg-brand-700 px-3 py-2 text-sm text-white" onClick={onLogout}>Logout</button>
        </motion.div>
        <Outlet />
      </main>
    </div>
  );
}

