
import mongoose from "mongoose";
import Poster from "../models/Poster.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ======================================================
// Create Poster
// ======================================================
export const createPoster = async (req, res) => {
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

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const poster = await Poster.create({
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
      message: "Poster created successfully",
      data: poster,
    });
  } catch (error) {
    console.error("Create Poster Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get All Posters
// ======================================================
export const getAllPosters = async (req, res) => {
  try {
    const posters = await Poster.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: posters.length,
      data: posters,
    });
  } catch (error) {
    console.error("Get All Posters Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get Poster By ID
// ======================================================
export const getPosterById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Poster ID",
      });
    }

    const poster = await Poster.findById(id);

    if (!poster) {
      return res.status(404).json({
        success: false,
        message: "Poster not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: poster,
    });
  } catch (error) {
    console.error("Get Poster By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Update Poster
// ======================================================
export const updatePoster = async (req, res) => {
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
        message: "Invalid Poster ID",
      });
    }

    const poster = await Poster.findById(id);

    if (!poster) {
      return res.status(404).json({
        success: false,
        message: "Poster not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      poster.name = name.trim();
    }

    if (email !== undefined) {
      poster.email = email;
    }

    if (mobile !== undefined) {
      poster.mobile = mobile;
    }

    if (abstractId !== undefined) {
      poster.abstractId = abstractId;
    }

    if (abstractTitle !== undefined) {
      poster.abstractTitle = abstractTitle;
    }

    if (track !== undefined) {
      poster.track = track;
    }

    if (date !== undefined) {
      poster.date = date;
    }

    if (time !== undefined) {
      poster.time = time;
    }

    if (hall !== undefined) {
      poster.hall = hall;
    }

    await poster.save();

    return res.status(200).json({
      success: true,
      message: "Poster updated successfully",
      data: poster,
    });
  } catch (error) {
    console.error("Update Poster Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Delete Poster
// ======================================================
export const deletePoster = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Poster ID",
      });
    }

    const poster = await Poster.findById(id);

    if (!poster) {
      return res.status(404).json({
        success: false,
        message: "Poster not found",
      });
    }

    await poster.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Poster deleted successfully",
    });
  } catch (error) {
    console.error("Delete Poster Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Poster
// ======================================================
export const sendSinglePosterEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Poster ID",
      });
    }

    const poster = await Poster.findById(id);

    if (!poster) {
      return res.status(404).json({
        success: false,
        message: "Poster not found",
      });
    }

    if (!poster.email || !poster.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Poster email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: poster.email,
      name: poster.name,

      templateKey:
        "2518b.554b0da719bc314.k1.79831ee2-de8c-11f1-a5dc-62df313bf14d.1a1cf8617ce",

      mergeInfo: {
        presenterName: poster.name,
        abstractId: poster.abstractId,
        posterTitle: poster.abstractTitle,
        track: poster.track,
        date: poster.date,
        time: poster.time,
        hall: poster.hall,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Poster email sent successfully.",
      data: {
        posterId: poster._id,
        posterName: poster.name,
        email: poster.email,
      },
    });
  } catch (error) {
    console.error("Send Single Poster Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send poster email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Posters
// ======================================================
export const sendBulkPosterEmails = async (req, res) => {
  try {
    const posters = await Poster.find().sort({
      createdAt: -1,
    });

    if (!posters.length) {
      return res.status(404).json({
        success: false,
        message: "No posters found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const poster of posters) {
      try {
        // Validate Poster Email
        if (!poster.email || !poster.email.trim()) {
          throw new Error("Poster email is missing");
        }

        // Send Poster Email
        await sendEmailWithTemplate({
          to: poster.email,
          name: poster.name,

          templateKey:
            "2518b.554b0da719bc314.k1.79831ee2-de8c-11f1-a5dc-62df313bf14d.1a1cf8617ce",

          mergeInfo: {
            presenterName: poster.name,
            abstractId: poster.abstractId,
            posterTitle: poster.abstractTitle,
            track: poster.track,
            date: poster.date,
            time: poster.time,
            hall: poster.hall,
          },
        });

        successCount++;

      } catch (err) {
        failedCount++;

        const errorMessage =
          err?.error?.message ||
          err?.message ||
          "Unknown error";

        failedEmails.push({
          posterId: poster._id,
          name: poster.name,
          email: poster.email,
          error: errorMessage,
        });
      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk poster email process completed.",
      total: posters.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("Send Bulk Poster Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk poster emails.",
    });
  }
};

// ======================================================
// Send Email to Single Reminder Poster
// ======================================================
export const sendSinglePosterReminderEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Poster ID",
      });
    }

    const poster = await Poster.findById(id);

    if (!poster) {
      return res.status(404).json({
        success: false,
        message: "Poster not found",
      });
    }

    if (!poster.email || !poster.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Poster email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: poster.email,
      name: poster.name,

      templateKey:
        "2518b.554b0da719bc314.k1.935e4751-e72d-11f1-9a52-525400c92439.1a20813a845",

      mergeInfo: {
        presenterName: poster.name,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Poster email sent successfully.",
      data: {
        posterId: poster._id,
        posterName: poster.name,
        email: poster.email,
      },
    });
  } catch (error) {
    console.error("Send Single Poster Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send poster email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Reminder Posters
// ======================================================
export const sendBulkPosterReminderEmails = async (req, res) => {
  try {
    const posters = await Poster.find().sort({
      createdAt: -1,
    });

    if (!posters.length) {
      return res.status(404).json({
        success: false,
        message: "No posters found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const poster of posters) {
      try {
        // Validate Poster Email
        if (!poster.email || !poster.email.trim()) {
          throw new Error("Poster email is missing");
        }

        // Send Poster Email
        await sendEmailWithTemplate({
          to: poster.email,
          name: poster.name,

          templateKey:
            "2518b.554b0da719bc314.k1.935e4751-e72d-11f1-9a52-525400c92439.1a20813a845",

          mergeInfo: {
            presenterName: poster.name,
          },
        });

        successCount++;

      } catch (err) {
        failedCount++;

        const errorMessage =
          err?.error?.message ||
          err?.message ||
          "Unknown error";

        failedEmails.push({
          posterId: poster._id,
          name: poster.name,
          email: poster.email,
          error: errorMessage,
        });
      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk poster email process completed.",
      total: posters.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("Send Bulk Poster Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk poster emails.",
    });
  }
};
