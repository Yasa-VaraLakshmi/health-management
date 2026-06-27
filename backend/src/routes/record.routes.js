import { Router } from "express";
import { createRecord, getRecords } from "../controllers/record.controller.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { validateRequest } from "../middleware/validate.middleware.js";
import { recordValidation } from "../validations/record.validation.js";

const router = Router();
router.use(protect);
router.get("/", getRecords);
router.post("/upload", authorize("admin", "doctor"), upload.single("labReport"), recordValidation, validateRequest, createRecord);
export default router;

