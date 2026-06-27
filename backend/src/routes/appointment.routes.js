import { Router } from "express";
import { createAppointment, deleteAppointment, getAppointments, updateAppointment } from "../controllers/appointment.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import { appointmentValidation } from "../validations/appointment.validation.js";

const router = Router();
router.use(protect);
router.route("/")
  .get(getAppointments)
  .post(authorize("admin", "doctor", "receptionist"), appointmentValidation, validateRequest, createAppointment);
router.route("/:id")
  .put(authorize("admin", "doctor", "receptionist"), updateAppointment)
  .delete(authorize("admin", "receptionist"), deleteAppointment);
export default router;

