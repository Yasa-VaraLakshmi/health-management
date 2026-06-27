import prisma from "./prisma.js";

const connectDB = async () => {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
    console.log("MySQL connected");
  } catch (e) {
    console.error("MySQL connect error:", e.message);
    process.exit(1);
  }
};

export default connectDB;
