import prisma from "../config/prisma.js";

export const createAppointment = async (req, res, next) => {
  try {
    const appointment = await prisma.appointment.create({
      data: {
        patientId: Number(req.body.patient),
        doctorId: Number(req.body.doctor),
        scheduledAt: new Date(req.body.scheduledAt),
        reason: req.body.reason || "",
        status: req.body.status || "scheduled"
      }
    });
    res.status(201).json(appointment);
  } catch (e) {
    next(e);
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    const { date, doctor, patient } = req.query;
    const where = {};
    if (doctor) where.doctorId = Number(doctor);
    if (patient) where.patientId = Number(patient);
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      where.scheduledAt = { gte: start, lte: end };
    }
    const rows = await prisma.appointment.findMany({
      where,
      include: {
        patient: { select: { id: true, fullName: true, contact: true } },
        doctor: { select: { id: true, name: true, email: true } }
      },
      orderBy: { scheduledAt: "asc" }
    });
    res.json(rows);
  } catch (e) {
    next(e);
  }
};

export const updateAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const data = { ...req.body };
    if (data.patient !== undefined) { data.patientId = Number(data.patient); delete data.patient; }
    if (data.doctor !== undefined) { data.doctorId = Number(data.doctor); delete data.doctor; }
    if (data.scheduledAt !== undefined) data.scheduledAt = new Date(data.scheduledAt);
    const row = await prisma.appointment.update({ where: { id }, data });
    res.json(row);
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "Appointment not found" });
    next(e);
  }
};

export const deleteAppointment = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.appointment.delete({ where: { id } });
    res.json({ message: "Appointment deleted" });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "Appointment not found" });
    next(e);
  }
};
