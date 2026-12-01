
import express from "express";

import {
  createRegistration,
  getAllRegistrations,
  getRegistrationById,
  updateRegistration,
  deleteRegistration,
  sendSingleRegistrationEmail,
  sendBulkRegistrationEmails,
} from "../controllers/registrationController.js";

const router = express.Router();

// ==========================
// Registration CRUD Routes
// ==========================

// Create Registration
router.post("/", createRegistration);

// Get All Registrations
router.get("/", getAllRegistrations);

// Send Bulk Registration Emails
// No IDs or request body required
router.post("/send-bulk-email", sendBulkRegistrationEmails);

// Get Registration By ID
router.get("/:id", getRegistrationById);

// Update Registration
router.put("/:id", updateRegistration);

// Delete Registration
router.delete("/:id", deleteRegistration);

// Send Single Registration Email
router.post("/:id/send-email", sendSingleRegistrationEmail);

export default router;
