import express from "express";

import {
  createDelegateData,
  getAllDelegateData,
  getDelegateDataById,
  updateDelegateData,
  deleteDelegateData,
  sendSingleDelegateDataEmail,
  sendBulkDelegateDataEmails,
} from "../controllers/delegateDataController.js";

const router = express.Router();

// Create
router.post("/", createDelegateData);

// Get All
router.get("/", getAllDelegateData);

// Send Bulk Email
// IMPORTANT: Keep this BEFORE /:id
router.post("/send-bulk-email", sendBulkDelegateDataEmails);

// Get By ID
router.get("/:id", getDelegateDataById);

// Update
router.put("/:id", updateDelegateData);

// Delete
router.delete("/:id", deleteDelegateData);

// Send Single Email
router.post("/:id/send-email", sendSingleDelegateDataEmail);

export default router;
