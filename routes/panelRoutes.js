import express from "express";

import {
  createPanel,
  getAllPanels,
  getPanelById,
  updatePanel,
  deletePanel,
  sendSinglePanelEmail,
  sendBulkPanelEmails,
} from "../controllers/panelController.js";

const router = express.Router();

// Create
router.post("/", createPanel);

// Get All
router.get("/", getAllPanels);

// Get By Id
router.get("/:id", getPanelById);

// Update
router.put("/:id", updatePanel);

// Delete
router.delete("/:id", deletePanel);

// Send Single Email
router.post("/:id/send-email", sendSinglePanelEmail);

// Send Bulk Email
router.post("/send-bulk-email", sendBulkPanelEmails);

export default router;