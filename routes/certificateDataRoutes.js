
import express from "express";

import {
  createCertificateData,
  getAllCertificateData,
  getCertificateDataById,
  updateCertificateData,
  deleteCertificateData,
  sendSingleCertificateEmail,
  sendBulkCertificateEmails,
} from "../controllers/certificateDataController.js";

const router = express.Router();

// Create
router.post("/", createCertificateData);

// Send Bulk Emails — must be before /:id
router.post("/send-bulk-email", sendBulkCertificateEmails);

// Get All
router.get("/", getAllCertificateData);

// Get By ID
router.get("/:id", getCertificateDataById);

// Update
router.put("/:id", updateCertificateData);

// Delete
router.delete("/:id", deleteCertificateData);

// Send Single Email
router.post("/:id/send-email", sendSingleCertificateEmail);

export default router;
