import { body } from "express-validator";

export const recordValidation = [
  body("patient").isInt({ min: 1 }),
  body("doctor").isInt({ min: 1 }),
  body("diagnosis").trim().notEmpty(),
  body("prescription").optional().isString(),
  body("notes").optional().isString()
];
