import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

export const protect = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) {
    res.status(401);
    return next(new Error("Unauthorized"));
  }
  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: Number(decoded.id) },
      select: { id: true, name: true, email: true, role: true, patientRefId: true }
    });
    if (!user) {
      res.status(401);
      return next(new Error("User not found"));
    }
    req.user = user;
    next();
  } catch {
    res.status(401);
    next(new Error("Invalid token"));
  }
};

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    res.status(403);
    return next(new Error("Forbidden"));
  }
  next();
};
