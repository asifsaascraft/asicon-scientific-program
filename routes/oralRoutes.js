
import express from "express";

import {
  createOral,
  getAllOrals,
  getOralById,
  updateOral,
  deleteOral,
  sendSingleOralEmail,
  sendBulkOralReminderEmails,
  sendBulkOralEmails,
  sendSingleOralReminderEmail,
} from "../controllers/oralController.js";

const router = express.Router();

// ==========================
// Oral CRUD Routes
// ==========================

// Create Oral
router.post("/", createOral);

// Get All Orals
router.get("/", getAllOrals);


// Send Bulk Oral Emails
// No IDs or request body required
router.post("/send-bulk-email", sendBulkOralEmails);

// Send Bulk Oral Reminder Emails
// No IDs or request body required
router.post("/send-bulk-email-reminder", sendBulkOralReminderEmails);


// Get Oral By ID
router.get("/:id", getOralById);

// Update Oral
router.put("/:id", updateOral);

// Delete Oral
router.delete("/:id", deleteOral);


// Send Single Oral Email
router.post("/:id/send-email", sendSingleOralEmail);

// Send Single Oral Reminder Email
router.post("/:id/send-email-reminder", sendSingleOralReminderEmail);

export default router;
