import prisma from "../config/prisma.js";

export const createRecord = async (req, res, next) => {
  try {
    const record = await prisma.medicalRecord.create({
      data: {
        patientId: Number(req.body.patient),
        doctorId: Number(req.body.doctor),
        diagnosis: req.body.diagnosis,
        prescription: req.body.prescription || "",
        notes: req.body.notes || "",
        labReportPath: req.file ? `/uploads/${req.file.filename}` : ""
      }
    });
    res.status(201).json(record);
  } catch (e) {
    next(e);
  }
};

export const getRecords = async (req, res, next) => {
  try {
    const { patient, doctor, from, to } = req.query;
    const where = {};
    if (patient) where.patientId = Number(patient);
    if (doctor) where.doctorId = Number(doctor);
    if (from || to) {
      where.visitDate = {};
      if (from) where.visitDate.gte = new Date(from);
      if (to) where.visitDate.lte = new Date(to);
    }
    const rows = await prisma.medicalRecord.findMany({
      where,
      include: {
        patient: { select: { id: true, fullName: true } },
        doctor: { select: { id: true, name: true } }
      },
      orderBy: { visitDate: "desc" }
    });
    res.json(rows);
  } catch (e) {
    next(e);
  }
};
