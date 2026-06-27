import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import api from "../api/axios.js";
import Button from "../components/ui/Button.jsx";
import FormInput from "../components/ui/FormInput.jsx";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "patient" });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      toast.success("Registered. Login now.");
      navigate("/login");
    } catch (e) {
      toast.error(e.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center p-4">
      <form className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-card" onSubmit={onSubmit}>
        <h2 className="text-2xl font-semibold text-brand-900">Create Account</h2>
        <FormInput label="Name" required value={form.name} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} />
        <FormInput label="Email" type="email" required value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
        <FormInput label="Password" type="password" minLength={8} required value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
        <div><label className="label">Role</label><select className="input" value={form.role} onChange={(e) => setForm((s) => ({ ...s, role: e.target.value }))}><option value="patient">Patient</option><option value="doctor">Doctor</option><option value="receptionist">Receptionist</option><option value="admin">Admin</option></select></div>
        <Button type="submit" className="w-full" disabled={loading}>{loading ? "Creating..." : "Register"}</Button>
        <p className="text-sm text-slate-500">Have an account? <Link className="text-brand-700" to="/login">Login</Link></p>
      </form>
    </div>
  );
}

