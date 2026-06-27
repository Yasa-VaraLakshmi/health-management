import sanitizeHtml from "sanitize-html";
import prisma from "../config/prisma.js";

export const createPatient = async (req, res, next) => {
  try {
    const conditions = Array.isArray(req.body.conditions) ? req.body.conditions.join(",") : "";
    const patient = await prisma.patient.create({
      data: {
        fullName: sanitizeHtml(req.body.fullName),
        age: Number(req.body.age),
        gender: req.body.gender,
        contact: req.body.contact,
        address: sanitizeHtml(req.body.address),
        medicalHistory: sanitizeHtml(req.body.medicalHistory || ""),
        conditions,
        createdById: req.user.id
      }
    });
    res.status(201).json(patient);
  } catch (e) {
    next(e);
  }
};

export const getPatients = async (req, res, next) => {
  try {
    const { q, condition } = req.query;
    const where = {};
    if (q) {
      const id = Number(q);
      where.OR = [{ fullName: { contains: q } }];
      if (Number.isInteger(id)) where.OR.push({ id });
    }
    if (condition) where.conditions = { contains: condition };
    const patients = await prisma.patient.findMany({ where, orderBy: { createdAt: "desc" } });
    res.json(patients);
  } catch (e) {
    next(e);
  }
};

export const getPatientById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const patient = await prisma.patient.findUnique({ where: { id } });
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    const records = await prisma.medicalRecord.findMany({
      where: { patientId: id },
      include: { doctor: { select: { id: true, name: true } } },
      orderBy: { visitDate: "desc" }
    });
    res.json({ patient, records });
  } catch (e) {
    next(e);
  }
};

export const updatePatient = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const updateData = { ...req.body };
    if (updateData.age !== undefined) updateData.age = Number(updateData.age);
    if (Array.isArray(updateData.conditions)) updateData.conditions = updateData.conditions.join(",");
    const patient = await prisma.patient.update({ where: { id }, data: updateData });
    res.json(patient);
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "Patient not found" });
    next(e);
  }
};

export const deletePatient = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.medicalRecord.deleteMany({ where: { patientId: id } });
    await prisma.appointment.deleteMany({ where: { patientId: id } });
    await prisma.patient.delete({ where: { id } });
    res.json({ message: "Patient deleted" });
  } catch (e) {
    if (e.code === "P2025") return res.status(404).json({ message: "Patient not found" });
    next(e);
  }
};
