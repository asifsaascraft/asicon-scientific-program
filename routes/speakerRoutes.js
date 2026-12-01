import express from "express";

import {
  createSpeaker,
  getAllSpeakers,
  getSpeakerById,
  updateSpeaker,
  deleteSpeaker,
  sendSingleSpeakerEmail,
  sendBulkSpeakerEmails,
} from "../controllers/speakerController.js";

const router = express.Router();

// ==========================
// CRUD APIs
// ==========================

// Create Speaker
router.post("/", createSpeaker);

// Get All Speakers
router.get("/", getAllSpeakers);

// ==========================
// Email APIs
// ==========================

// IMPORTANT:
// This must come BEFORE /:id
router.post("/send-bulk-email", sendBulkSpeakerEmails);

// Send Email to Single Speaker
router.post("/:id/send-email", sendSingleSpeakerEmail);

// ==========================
// Get / Update / Delete By ID
// ==========================

// Get Speaker By ID
router.get("/:id", getSpeakerById);

// Update Speaker
router.put("/:id", updateSpeaker);

// Delete Speaker
router.delete("/:id", deleteSpeaker);

export default router;
