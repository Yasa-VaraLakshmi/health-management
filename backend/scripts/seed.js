import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import prisma from "../src/config/prisma.js";

dotenv.config();

const seed = async () => {
  await prisma.$connect();
  await prisma.medicalRecord.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.user.deleteMany();
  const pwd = await bcrypt.hash("Password123!", 10);
  const admin = await prisma.user.create({ data: { name: "System Admin", email: "admin@health.local", password: pwd, role: "admin" } });
  const doctor = await prisma.user.create({ data: { name: "Dr. Priya Rao", email: "doctor@health.local", password: pwd, role: "doctor" } });
  const receptionist = await prisma.user.create({ data: { name: "Reception Desk", email: "reception@health.local", password: pwd, role: "receptionist" } });
  const patientUser = await prisma.user.create({ data: { name: "Aarav Sharma", email: "patient@health.local", password: pwd, role: "patient" } });

  const p1 = await prisma.patient.create({
    data: {
      fullName: "Aarav Sharma",
      age: 29,
      gender: "male",
      contact: "+91-9000000001",
      address: "Bengaluru",
      medicalHistory: "Asthma",
      conditions: "asthma",
      createdById: receptionist.id
    }
  });
  await prisma.patient.create({
    data: {
      fullName: "Nisha Verma",
      age: 41,
      gender: "female",
      contact: "+91-9000000002",
      address: "Hyderabad",
      medicalHistory: "Type 2 diabetes",
      conditions: "diabetes",
      createdById: receptionist.id
    }
  });

  await prisma.user.update({ where: { id: patientUser.id }, data: { patientRefId: p1.id } });
  await prisma.appointment.create({ data: { patientId: p1.id, doctorId: doctor.id, scheduledAt: new Date(), reason: "Breathing discomfort" } });
  await prisma.medicalRecord.create({ data: { patientId: p1.id, doctorId: doctor.id, diagnosis: "Mild asthma flare", prescription: "Inhaler twice daily", notes: "Avoid dust" } });
  console.log("Seed completed");
  await prisma.$disconnect();
};

seed().catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
