
import mongoose from "mongoose";
import Registration from "../models/Registration.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ======================================================
// Create Registration
// ======================================================
export const createRegistration = async (req, res) => {
  try {
    const { name, email, mobile } = req.body || {};

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const registration = await Registration.create({
      name: name.trim(),
      email,
      mobile,
    });

    return res.status(201).json({
      success: true,
      message: "Registration created successfully",
      data: registration,
    });
  } catch (error) {
    console.error("Create Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get All Registrations
// ======================================================
export const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    console.error("Get All Registrations Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get Registration By ID
// ======================================================
export const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Registration ID",
      });
    }

    const registration = await Registration.findById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: registration,
    });
  } catch (error) {
    console.error("Get Registration By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Update Registration
// ======================================================
export const updateRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, mobile } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Registration ID",
      });
    }

    const registration = await Registration.findById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      registration.name = name.trim();
    }

    if (email !== undefined) {
      registration.email = email;
    }

    if (mobile !== undefined) {
      registration.mobile = mobile;
    }

    await registration.save();

    return res.status(200).json({
      success: true,
      message: "Registration updated successfully",
      data: registration,
    });
  } catch (error) {
    console.error("Update Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Delete Registration
// ======================================================
export const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Registration ID",
      });
    }

    const registration = await Registration.findById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    await registration.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Registration deleted successfully",
    });
  } catch (error) {
    console.error("Delete Registration Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Registration
// ======================================================
export const sendSingleRegistrationEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Registration ID",
      });
    }

    const registration = await Registration.findById(id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    if (!registration.email || !registration.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Registration email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: registration.email,
      name: registration.name,

      templateKey: "2518b.554b0da719bc314.k1.ac16fc80-de7a-11f1-a5dc-62df313bf14d.1a1cf116c48",

      mergeInfo: {
        name: registration.name,
        registration_name: registration.name,
        registration_email: registration.email,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Registration email sent successfully.",
      data: {
        registrationId: registration._id,
        registrationName: registration.name,
        email: registration.email,
      },
    });
  } catch (error) {
    console.error("Send Single Registration Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send registration email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Registrations
// ======================================================
export const sendBulkRegistrationEmails = async (req, res) => {
  try {

    const registrations = await Registration.find().sort({
      createdAt: -1,
    });

    if (!registrations.length) {
      return res.status(404).json({
        success: false,
        message: "No registration found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const registration of registrations) {
      try {
        // Validate Registration Email
        if (!registration.email || !registration.email.trim()) {
          throw new Error("Registration email is missing");
        }

        // Send Registration Email
        await sendEmailWithTemplate({
          to: registration.email,
          name: registration.name,

          templateKey: "2518b.554b0da719bc314.k1.ac16fc80-de7a-11f1-a5dc-62df313bf14d.1a1cf116c48",

          mergeInfo: {
            name: registration.name,
            registration_name: registration.name,
            registration_email: registration.email,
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
          registrationId: registration._id,
          name: registration.name,
          email: registration.email,
          error: errorMessage,
        });

      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk registration email process completed.",
      total: registrations.length,
      successCount,
      failedCount,
      failedEmails,
    });

  } catch (error) {
    console.error("Send Bulk Registration Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk registration emails.",
    });
  }
};
