
import express from "express";

import {
  createPoster,
  getAllPosters,
  getPosterById,
  updatePoster,
  deletePoster,
  sendSinglePosterEmail,
  sendBulkPosterEmails,
  sendBulkPosterReminderEmails,
  sendSinglePosterReminderEmail,
} from "../controllers/posterController.js";

const router = express.Router();

// ==========================
// Poster CRUD Routes
// ==========================

// Create Poster
router.post("/", createPoster);

// Get All Posters
router.get("/", getAllPosters);

// Send Bulk Poster Emails
// No IDs or request body required
router.post("/send-bulk-email", sendBulkPosterEmails);

// Send Bulk Poster Reminder Emails
// No IDs or request body required
router.post("/send-bulk-email-reminder", sendBulkPosterReminderEmails);


// Get Poster By ID
router.get("/:id", getPosterById);

// Update Poster
router.put("/:id", updatePoster);

// Delete Poster
router.delete("/:id", deletePoster);

// Send Single Poster Email
router.post("/:id/send-email", sendSinglePosterEmail);

// Send Single Poster Reminder Email
router.post("/:id/send-email-reminder", sendSinglePosterReminderEmail);

export default router;
