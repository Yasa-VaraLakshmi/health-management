import { body } from "express-validator";

export const registerValidation = [
  body("name").trim().notEmpty(),
  body("email").isEmail(),
  body("password").isLength({ min: 8 }),
  body("role").optional().isIn(["admin", "doctor", "receptionist", "patient"])
];

export const loginValidation = [body("email").isEmail(), body("password").notEmpty()];

