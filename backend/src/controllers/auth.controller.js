import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sanitizeHtml from "sanitize-html";
import prisma from "../config/prisma.js";

const tokenFor = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1d" });

export const register = async (req, res, next) => {
  try {
    const email = String(req.body.email || "").toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(409).json({ message: "User already exists" });
    const user = await prisma.user.create({
      data: {
        name: sanitizeHtml(req.body.name || ""),
        email,
        password: await bcrypt.hash(req.body.password, 10),
        role: req.body.role || "patient"
      }
    });
    res.status(201).json({
      token: tokenFor(user.id),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) {
    next(e);
  }
};

export const login = async (req, res, next) => {
  try {
    const email = String(req.body.email || "").toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({
      token: tokenFor(user.id),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) {
    next(e);
  }
};
