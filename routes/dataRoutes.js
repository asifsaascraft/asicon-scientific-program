import express from "express";

import {
  createData,
  getAllData,
  getDataById,
  updateData,
  deleteData,
  sendSingleDataEmail,
  sendBulkDataEmails,
} from "../controllers/dataController.js";

const router = express.Router();

// Create
router.post("/", createData);

// Get All
router.get("/", getAllData);

// Get By Id
router.get("/:id", getDataById);

// Update
router.put("/:id", updateData);

// Delete
router.delete("/:id", deleteData);

// Send Single Email
router.post("/:id/send-email", sendSingleDataEmail);

// Send Bulk Email
router.post("/send-bulk-email", sendBulkDataEmails);

export default router;