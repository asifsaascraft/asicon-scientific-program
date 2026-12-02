
import express from "express";

import {
  createPresenterData,
  getAllPresenterData,
  getPresenterDataById,
  updatePresenterData,
  deletePresenterData,
  sendSinglePresenterDataEmail,
  sendBulkPresenterDataEmails,
} from "../controllers/presenterDataController.js";

const router = express.Router();

// Create
router.post("/", createPresenterData);

// Get All
router.get("/", getAllPresenterData);

// Send Bulk Email
// IMPORTANT: Keep this BEFORE /:id
router.post("/send-bulk-email", sendBulkPresenterDataEmails);

// Get By ID
router.get("/:id", getPresenterDataById);

// Update
router.put("/:id", updatePresenterData);

// Delete
router.delete("/:id", deletePresenterData);

// Send Single Email
router.post("/:id/send-email", sendSinglePresenterDataEmail);

export default router;
