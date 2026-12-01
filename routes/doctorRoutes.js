import express from "express";

import {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
  sendSingleDoctorEmail,
  sendBulkDoctorEmails,
  sendSingleDoctorThankYouEmail,
  sendBulkDoctorThankYouEmails,
} from "../controllers/doctorController.js";

const router = express.Router();

// Thank-you email APIs — keep these before /:id routes
router.post(
  "/send-bulk-thankyou-email",
  sendBulkDoctorThankYouEmails,
);

router.post(
  "/:id/send-thankyou-email",
  sendSingleDoctorThankYouEmail,
);

// CRUD
router.post("/", createDoctor);
router.get("/", getAllDoctors);
router.get("/:id", getDoctorById);
router.put("/:id", updateDoctor);
router.delete("/:id", deleteDoctor);

// Email APIs
router.post("/:id/send-email", sendSingleDoctorEmail);
router.post("/send-bulk-email", sendBulkDoctorEmails);

export default router;