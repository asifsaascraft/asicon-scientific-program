
import mongoose from "mongoose";
import Oral from "../models/Oral.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ======================================================
// Create Oral
// ======================================================
export const createOral = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      abstractId,
      abstractTitle,
      track,
      date,
      time,
      hall,
    } = req.body || {};

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const oral = await Oral.create({
      name: name.trim(),
      email,
      mobile,
      abstractId,
      abstractTitle,
      track,
      date,
      time,
      hall,
    });

    return res.status(201).json({
      success: true,
      message: "Oral presentation created successfully",
      data: oral,
    });
  } catch (error) {
    console.error("Create Oral Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get All Orals
// ======================================================
export const getAllOrals = async (req, res) => {
  try {
    const orals = await Oral.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: orals.length,
      data: orals,
    });
  } catch (error) {
    console.error("Get All Orals Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get Oral By ID
// ======================================================
export const getOralById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Oral ID",
      });
    }

    const oral = await Oral.findById(id);

    if (!oral) {
      return res.status(404).json({
        success: false,
        message: "Oral presentation not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: oral,
    });
  } catch (error) {
    console.error("Get Oral By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Update Oral
// ======================================================
export const updateOral = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      mobile,
      abstractId,
      abstractTitle,
      track,
      date,
      time,
      hall,
    } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Oral ID",
      });
    }

    const oral = await Oral.findById(id);

    if (!oral) {
      return res.status(404).json({
        success: false,
        message: "Oral presentation not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      oral.name = name.trim();
    }

    if (email !== undefined) {
      oral.email = email;
    }

    if (mobile !== undefined) {
      oral.mobile = mobile;
    }

    if (abstractId !== undefined) {
      oral.abstractId = abstractId;
    }

    if (abstractTitle !== undefined) {
      oral.abstractTitle = abstractTitle;
    }

    if (track !== undefined) {
      oral.track = track;
    }

    if (date !== undefined) {
      oral.date = date;
    }

    if (time !== undefined) {
      oral.time = time;
    }

    if (hall !== undefined) {
      oral.hall = hall;
    }

    await oral.save();

    return res.status(200).json({
      success: true,
      message: "Oral presentation updated successfully",
      data: oral,
    });
  } catch (error) {
    console.error("Update Oral Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Delete Oral
// ======================================================
export const deleteOral = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Oral ID",
      });
    }

    const oral = await Oral.findById(id);

    if (!oral) {
      return res.status(404).json({
        success: false,
        message: "Oral presentation not found",
      });
    }

    await oral.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Oral presentation deleted successfully",
    });
  } catch (error) {
    console.error("Delete Oral Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Oral Presenter
// ======================================================
export const sendSingleOralEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Oral ID",
      });
    }

    const oral = await Oral.findById(id);

    if (!oral) {
      return res.status(404).json({
        success: false,
        message: "Oral presentation not found",
      });
    }

    if (!oral.email || !oral.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Oral presenter email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: oral.email,
      name: oral.name,

      templateKey:
        "2518b.554b0da719bc314.k1.18253930-dfea-11f1-99e7-d2cf08f4ca8c.1a1d8795c43",

      mergeInfo: {
        presenterName: oral.name,
        abstractId: oral.abstractId,
        posterTitle: oral.abstractTitle,
        track: oral.track,
        date: oral.date,
        time: oral.time,
        hall: oral.hall,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Oral presentation email sent successfully.",
      data: {
        oralId: oral._id,
        presenterName: oral.name,
        email: oral.email,
      },
    });
  } catch (error) {
    console.error("Send Single Oral Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send oral presentation email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Oral Presenters
// ======================================================
export const sendBulkOralEmails = async (req, res) => {
  try {
    const orals = await Oral.find().sort({
      createdAt: -1,
    });

    if (!orals.length) {
      return res.status(404).json({
        success: false,
        message: "No oral presentations found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const oral of orals) {
      try {
        // Validate Oral Presenter Email
        if (!oral.email || !oral.email.trim()) {
          throw new Error("Oral presenter email is missing");
        }

        // Send Oral Presentation Email
        await sendEmailWithTemplate({
          to: oral.email,
          name: oral.name,

          templateKey:
            "2518b.554b0da719bc314.k1.18253930-dfea-11f1-99e7-d2cf08f4ca8c.1a1d8795c43",

          mergeInfo: {
            presenterName: oral.name,
            abstractId: oral.abstractId,
            posterTitle: oral.abstractTitle,
            track: oral.track,
            date: oral.date,
            time: oral.time,
            hall: oral.hall,
          },
        });

        successCount++;

        console.log(
          `Oral presentation email sent successfully: ${oral.email}`,
        );
      } catch (err) {
        failedCount++;

        const errorMessage =
          err?.error?.message ||
          err?.message ||
          "Unknown error";

        failedEmails.push({
          oralId: oral._id,
          name: oral.name,
          email: oral.email,
          error: errorMessage,
        });
      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk oral presentation email process completed.",
      total: orals.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("Send Bulk Oral Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk oral presentation emails.",
    });
  }
};


// ======================================================
// Send Email to Single Oral Reminder Presenter
// ======================================================
export const sendSingleOralReminderEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Oral ID",
      });
    }

    const oral = await Oral.findById(id);

    if (!oral) {
      return res.status(404).json({
        success: false,
        message: "Oral presentation not found",
      });
    }

    if (!oral.email || !oral.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Oral presenter email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: oral.email,
      name: oral.name,

      templateKey:
        "2518b.554b0da719bc314.k1.935e4751-e72d-11f1-9a52-525400c92439.1a20813a845",

      mergeInfo: {
        presenterName: oral.name,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Oral presentation email sent successfully.",
      data: {
        oralId: oral._id,
        presenterName: oral.name,
        email: oral.email,
      },
    });
  } catch (error) {
    console.error("Send Single Oral Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send oral presentation email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Oral Reminder Presenters
// ======================================================
export const sendBulkOralReminderEmails = async (req, res) => {
  try {
    const orals = await Oral.find().sort({
      createdAt: -1,
    });

    if (!orals.length) {
      return res.status(404).json({
        success: false,
        message: "No oral presentations found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const oral of orals) {
      try {
        // Validate Oral Presenter Email
        if (!oral.email || !oral.email.trim()) {
          throw new Error("Oral presenter email is missing");
        }

        // Send Oral Presentation Email
        await sendEmailWithTemplate({
          to: oral.email,
          name: oral.name,

          templateKey:
            "2518b.554b0da719bc314.k1.935e4751-e72d-11f1-9a52-525400c92439.1a20813a845",

          mergeInfo: {
            presenterName: oral.name,
          },
        });

        successCount++;

        console.log(
          `Oral presentation email sent successfully: ${oral.email}`,
        );
      } catch (err) {
        failedCount++;

        const errorMessage =
          err?.error?.message ||
          err?.message ||
          "Unknown error";

        failedEmails.push({
          oralId: oral._id,
          name: oral.name,
          email: oral.email,
          error: errorMessage,
        });
      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk oral presentation email process completed.",
      total: orals.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("Send Bulk Oral Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk oral presentation emails.",
    });
  }
};
