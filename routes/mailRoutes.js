import express from "express";

import {
  createMail,
  getAllMails,
  getMailById,
  updateMail,
  deleteMail,
  sendSingleMail,
  sendBulkMails,
} from "../controllers/mailController.js";

const router = express.Router();

// ==========================
// Create
// ==========================
router.post("/", createMail);

// ==========================
// Get All
// ==========================
router.get("/", getAllMails);

// ==========================
// Send Bulk Email
// IMPORTANT: Keep this BEFORE /:id
// ==========================
router.post("/send-bulk-email", sendBulkMails);

// ==========================
// Get By ID
// ==========================
router.get("/:id", getMailById);

// ==========================
// Update
// ==========================
router.put("/:id", updateMail);

// ==========================
// Delete
// ==========================
router.delete("/:id", deleteMail);

// ==========================
// Send Single Email
// ==========================
router.post("/:id/send-email", sendSingleMail);

export default router;