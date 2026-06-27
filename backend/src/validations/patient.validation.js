import { body } from "express-validator";

export const patientValidation = [
  body("fullName").trim().notEmpty(),
  body("age").isInt({ min: 0, max: 120 }),
  body("gender").isIn(["male", "female", "other"]),
  body("contact").trim().notEmpty(),
  body("address").trim().notEmpty(),
  body("medicalHistory").optional().isString(),
  body("conditions").optional().isArray()
];

