
import express from "express";

import {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
  sendSingleHotelEmail,
  sendBulkHotelEmails,
} from "../controllers/hotelController.js";

const router = express.Router();

// Create
router.post("/", createHotel);

// Get All
router.get("/", getAllHotels);

// Send Bulk Emails
router.post("/send-bulk-email", sendBulkHotelEmails);

// Get By ID
router.get("/:id", getHotelById);

// Update
router.put("/:id", updateHotel);

// Delete
router.delete("/:id", deleteHotel);

// Send Single Email
router.post("/:id/send-email", sendSingleHotelEmail);

export default router;
