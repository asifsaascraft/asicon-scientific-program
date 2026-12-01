
import Hotel from "../models/Hotel.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// AROICON 2026 Hotel Email Template
const HOTEL_TEMPLATE_KEY =
  "2518b.554b0da719bc314.k1.408d3060-ea64-11f1-a5fe-ae9c7e0b6a9f.1a21d232666";

// ==========================
// Create Hotel Data
// ==========================
export const createHotel = async (req, res) => {
  try {
    const { name, email, hotel, ciDate, coDate, url } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "Name and URL are required",
      });
    }

    const hotelData = await Hotel.create({
      name,
      email,
      hotel,
      ciDate,
      coDate,
      url,
    });

    res.status(201).json({
      success: true,
      message: "Hotel data created successfully",
      data: hotelData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Hotel Data
// ==========================
export const getAllHotels = async (req, res) => {
  try {
    const hotelList = await Hotel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: hotelList.length,
      data: hotelList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Hotel Data By ID
// ==========================
export const getHotelById = async (req, res) => {
  try {
    const hotelData = await Hotel.findById(req.params.id);

    if (!hotelData) {
      return res.status(404).json({
        success: false,
        message: "Hotel data not found",
      });
    }

    res.status(200).json({
      success: true,
      data: hotelData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Hotel Data
// ==========================
export const updateHotel = async (req, res) => {
  try {
    const { name, email, hotel, ciDate, coDate, url } = req.body;

    const hotelData = await Hotel.findById(req.params.id);

    if (!hotelData) {
      return res.status(404).json({
        success: false,
        message: "Hotel data not found",
      });
    }

    if (name !== undefined) hotelData.name = name;
    if (email !== undefined) hotelData.email = email;
    if (hotel !== undefined) hotelData.hotel = hotel;
    if (ciDate !== undefined) hotelData.ciDate = ciDate;
    if (coDate !== undefined) hotelData.coDate = coDate;
    if (url !== undefined) hotelData.url = url;

    await hotelData.save();

    res.status(200).json({
      success: true,
      message: "Hotel data updated successfully",
      data: hotelData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Hotel Data
// ==========================
export const deleteHotel = async (req, res) => {
  try {
    const hotelData = await Hotel.findById(req.params.id);

    if (!hotelData) {
      return res.status(404).json({
        success: false,
        message: "Hotel data not found",
      });
    }

    await hotelData.deleteOne();

    res.status(200).json({
      success: true,
      message: "Hotel data deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Hotel
// ==========================
export const sendSingleHotelEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const hotelData = await Hotel.findById(id);

    if (!hotelData) {
      return res.status(404).json({
        success: false,
        message: "Hotel data not found",
      });
    }

    if (!hotelData.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available for this hotel data.",
      });
    }

    await sendEmailWithTemplate({
      to: hotelData.email,
      name: hotelData.name,
      templateKey: HOTEL_TEMPLATE_KEY,
      mergeInfo: {
        name: hotelData.name,
        hotel: hotelData.hotel || "",
        ciDate: hotelData.ciDate || "",
        coDate: hotelData.coDate || "",
        url: hotelData.url,
      },
    });

    res.status(200).json({
      success: true,
      message: "Hotel email sent successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send hotel email.",
      error,
    });
  }
};

// ==========================
// Send Bulk Emails to All Hotels
// ==========================
export const sendBulkHotelEmails = async (req, res) => {
  try {
    const hotelList = await Hotel.find({
      email: { $exists: true, $ne: "" },
    });

    if (!hotelList.length) {
      return res.status(404).json({
        success: false,
        message: "No hotel data with email addresses found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    for (const hotelData of hotelList) {
      try {
        await sendEmailWithTemplate({
          to: hotelData.email,
          name: hotelData.name,
          templateKey: HOTEL_TEMPLATE_KEY,
          mergeInfo: {
            name: hotelData.name,
            hotel: hotelData.hotel || "",
            ciDate: hotelData.ciDate || "",
            coDate: hotelData.coDate || "",
            url: hotelData.url,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          email: hotelData.email,
          error: err.message,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk hotel email process completed.",
      total: hotelList.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk hotel emails.",
      error,
    });
  }
};
