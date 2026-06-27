import { body } from "express-validator";

export const appointmentValidation = [
  body("patient").isInt({ min: 1 }),
  body("doctor").isInt({ min: 1 }),
  body("scheduledAt").isISO8601(),
  body("reason").optional().isString(),
  body("status").optional().isIn(["scheduled", "completed", "cancelled"])
];
