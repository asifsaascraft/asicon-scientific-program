
import mongoose from "mongoose";
import Faculty from "../models/Faculty.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ======================================================
// Create Faculty
// ======================================================
export const createFaculty = async (req, res) => {
  try {
    const { name, email, mobile } = req.body || {};

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const faculty = await Faculty.create({
      name: name.trim(),
      email,
      mobile,
    });

    return res.status(201).json({
      success: true,
      message: "Faculty created successfully",
      data: faculty,
    });
  } catch (error) {
    console.error("Create Faculty Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get All Faculty
// ======================================================
export const getAllFaculty = async (req, res) => {
  try {
    const faculties = await Faculty.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: faculties.length,
      data: faculties,
    });
  } catch (error) {
    console.error("Get All Faculty Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Get Faculty By ID
// ======================================================
export const getFacultyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Faculty ID",
      });
    }

    const faculty = await Faculty.findById(id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    console.error("Get Faculty By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Update Faculty
// ======================================================
export const updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, mobile } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Faculty ID",
      });
    }

    const faculty = await Faculty.findById(id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      faculty.name = name.trim();
    }

    if (email !== undefined) {
      faculty.email = email;
    }

    if (mobile !== undefined) {
      faculty.mobile = mobile;
    }

    await faculty.save();

    return res.status(200).json({
      success: true,
      message: "Faculty updated successfully",
      data: faculty,
    });
  } catch (error) {
    console.error("Update Faculty Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Delete Faculty
// ======================================================
export const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Faculty ID",
      });
    }

    const faculty = await Faculty.findById(id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    await faculty.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Faculty deleted successfully",
    });
  } catch (error) {
    console.error("Delete Faculty Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Faculty
// ======================================================
export const sendSingleFacultyEmail = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Faculty ID",
      });
    }

    const faculty = await Faculty.findById(id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: "Faculty not found",
      });
    }

    if (!faculty.email || !faculty.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Faculty email is missing",
      });
    }

    await sendEmailWithTemplate({
      to: faculty.email,
      name: faculty.name,

      templateKey: "2518b.554b0da719bc314.k1.68a9ca50-de6f-11f1-8292-ae9c7e0b6a9f.1a1cec79b75",

      mergeInfo: {
        name: faculty.name,
        faculty_name: faculty.name,
        faculty_email: faculty.email,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Faculty email sent successfully.",
      data: {
        facultyId: faculty._id,
        facultyName: faculty.name,
        email: faculty.email,
      },
    });
  } catch (error) {
    console.error("Send Single Faculty Email Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send faculty email.",
    });
  }
};

// ======================================================
// Send Bulk Emails to All Faculty
// ======================================================
export const sendBulkFacultyEmails = async (req, res) => {
  try {

    const faculties = await Faculty.find().sort({
      createdAt: -1,
    });

    if (!faculties.length) {
      return res.status(404).json({
        success: false,
        message: "No faculty found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send emails one by one
    for (const faculty of faculties) {
      try {
        // Validate Faculty Email
        if (!faculty.email || !faculty.email.trim()) {
          throw new Error("Faculty email is missing");
        }

        // Send Faculty Email
        await sendEmailWithTemplate({
          to: faculty.email,
          name: faculty.name,

          templateKey: "2518b.554b0da719bc314.k1.68a9ca50-de6f-11f1-8292-ae9c7e0b6a9f.1a1cec79b75",

          mergeInfo: {
            name: faculty.name,
            faculty_name: faculty.name,
            faculty_email: faculty.email,
          },
        });

        successCount++;

        console.log(
          `Faculty email sent successfully: ${faculty.email}`,
        );
      } catch (err) {
        failedCount++;

        const errorMessage =
          err?.error?.message ||
          err?.message ||
          "Unknown error";

        failedEmails.push({
          facultyId: faculty._id,
          name: faculty.name,
          email: faculty.email,
          error: errorMessage,
        });

      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk faculty email process completed.",
      total: faculties.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("Send Bulk Faculty Emails Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk faculty emails.",
    });
  }
};
