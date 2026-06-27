import { Router } from "express";
import { createPatient, deletePatient, getPatientById, getPatients, updatePatient } from "../controllers/patient.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import { patientValidation } from "../validations/patient.validation.js";

const router = Router();
router.use(protect);
router.route("/")
  .get(getPatients)
  .post(authorize("admin", "doctor", "receptionist"), patientValidation, validateRequest, createPatient);
router.route("/:id")
  .get(getPatientById)
  .put(authorize("admin", "doctor", "receptionist"), patientValidation, validateRequest, updatePatient)
  .delete(authorize("admin"), deletePatient);
export default router;

