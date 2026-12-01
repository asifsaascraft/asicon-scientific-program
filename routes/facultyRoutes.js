
import express from "express";

import {
  createFaculty,
  getAllFaculty,
  getFacultyById,
  updateFaculty,
  deleteFaculty,
  sendSingleFacultyEmail,
  sendBulkFacultyEmails,
} from "../controllers/facultyController.js";

const router = express.Router();

// ==========================
// Faculty CRUD Routes
// ==========================

// Create Faculty
router.post("/", createFaculty);

// Get All Faculty
router.get("/", getAllFaculty);

// Send Bulk Faculty Emails
// No IDs or request body required
router.post("/send-bulk-email", sendBulkFacultyEmails);

// Get Faculty By ID
router.get("/:id", getFacultyById);

// Update Faculty
router.put("/:id", updateFaculty);

// Delete Faculty
router.delete("/:id", deleteFaculty);

// Send Single Faculty Email
router.post("/:id/send-email", sendSingleFacultyEmail);

export default router;
