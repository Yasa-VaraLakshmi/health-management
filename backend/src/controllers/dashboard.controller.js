import prisma from "../config/prisma.js";

export const getSummary = async (_req, res, next) => {
  try {
    const totalPatients = await prisma.patient.count();
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const appointmentsToday = await prisma.appointment.count({ where: { scheduledAt: { gte: start, lte: end } } });
    const recentRecords = await prisma.medicalRecord.findMany({
      include: { patient: { select: { fullName: true } }, doctor: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      take: 5
    });
    const trendRecords = await prisma.medicalRecord.findMany({ select: { visitDate: true } });
    const map = new Map();
    trendRecords.forEach((r) => {
      const m = new Date(r.visitDate).getMonth() + 1;
      map.set(m, (map.get(m) || 0) + 1);
    });
    const monthlyTrend = [...map.entries()].sort((a, b) => a[0] - b[0]).map(([month, count]) => ({ month, count }));
    res.json({ totalPatients, appointmentsToday, recentRecords, monthlyTrend });
  } catch (e) {
    next(e);
  }
};
