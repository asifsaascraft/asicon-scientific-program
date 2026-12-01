import express from "express";

import {
  createMember,
  getAllMembers,
  getMemberById,
  updateMember,
  deleteMember,
  sendSingleMemberEmail,
  sendBulkMemberEmails,
} from "../controllers/memberController.js";

const router = express.Router();

// ==========================
// CRUD APIs
// ==========================

// Create Member
router.post("/", createMember);

// Get All Members
router.get("/", getAllMembers);

// Get Member By ID
router.get("/:id", getMemberById);

// Update Member
router.put("/:id", updateMember);

// Delete Member
router.delete("/:id", deleteMember);

// ==========================
// Email APIs
// ==========================

// Send Email to Single Member
router.post("/:id/send-email", sendSingleMemberEmail);

// Send Email to All Members
router.post("/send-bulk-email", sendBulkMemberEmails);

export default router;
