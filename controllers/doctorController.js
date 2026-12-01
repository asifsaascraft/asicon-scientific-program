import Doctor from "../models/Doctor.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ======================================================
// Helper: Generate QR Code URL
// ======================================================
const generateQrCodeUrl = (regNum) => {
  if (!regNum) {
    throw new Error("Registration number is required to generate QR code");
  }

  return `https://quickchart.io/qr?text=${encodeURIComponent(
    regNum,
  )}&size=180&margin=2`;
};

// ==========================
// Create Doctor
// ==========================
export const createDoctor = async (req, res) => {
  try {
    const { name, email, mobile, regNum, category } = req.body;

    if (!name || !regNum) {
      return res.status(400).json({
        success: false,
        message: "Name and registration number are required",
      });
    }

    const doctor = await Doctor.create({
      name,
      email,
      mobile,
      regNum,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Doctors
// ==========================
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Doctor By ID
// ==========================
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Doctor
// ==========================
export const updateDoctor = async (req, res) => {
  try {
    const { name, email, mobile, regNum, category } = req.body;

    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    // Update only fields that are provided
    if (name !== undefined) {
      doctor.name = name;
    }

    if (email !== undefined) {
      doctor.email = email;
    }

    if (mobile !== undefined) {
      doctor.mobile = mobile;
    }

    if (regNum !== undefined) {
      doctor.regNum = regNum;
    }

    if (category !== undefined) {
      doctor.category = category;
    }

    await doctor.save();

    res.status(200).json({
      success: true,
      message: "Doctor updated successfully",
      data: doctor,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Doctor
// ==========================
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    await doctor.deleteOne();

    res.status(200).json({
      success: true,
      message: "Doctor deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Doctor
// ======================================================
export const sendSingleDoctorEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    // Check email
    if (!doctor.email) {
      return res.status(400).json({
        success: false,
        message: "Doctor email is missing",
      });
    }

    // Check registration number
    if (!doctor.regNum) {
      return res.status(400).json({
        success: false,
        message: "Doctor registration number is missing",
      });
    }

    // Generate QR Code URL
    const qrUrl = generateQrCodeUrl(doctor.regNum);

    await sendEmailWithTemplate({
      to: doctor.email,
      name: doctor.name,

      templateKey:
        "2518b.554b0da719bc314.k1.ff86a9a0-e173-11f1-a5dc-62df313bf14d.1a1e28ed93a",

      mergeInfo: {
        doctor_name: doctor.name,
        reg_number: doctor.regNum,
        badge_category: doctor.category,
        qr_url: qrUrl,
      },
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully.",
      data: {
        doctorName: doctor.name,
        email: doctor.email,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error?.error?.message || error?.message || "Failed to send email.",
    });
  }
};

// ======================================================
// Send Email to All Doctors
// ======================================================
export const sendBulkDoctorEmails = async (req, res) => {
  try {
    // Get all doctors from MongoDB
    const doctors = await Doctor.find();

    if (!doctors.length) {
      return res.status(404).json({
        success: false,
        message: "No doctor found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send email one by one
    for (const doctor of doctors) {
      try {
        // ============================================
        // Validate email
        // ============================================
        if (!doctor.email) {
          throw new Error("Doctor email is missing");
        }

        // ============================================
        // Validate registration number
        // ============================================
        if (!doctor.regNum) {
          throw new Error("Registration number is missing");
        }

        // ============================================
        // Generate QR Code URL
        // ============================================
        const qrUrl = generateQrCodeUrl(doctor.regNum);

        // ============================================
        // Send ZeptoMail Email
        // ============================================
        await sendEmailWithTemplate({
          to: doctor.email,
          name: doctor.name,

          templateKey:
            "2518b.554b0da719bc314.k1.ff86a9a0-e173-11f1-a5dc-62df313bf14d.1a1e28ed93a",

          mergeInfo: {
            doctor_name: doctor.name,
            reg_number: doctor.regNum,
            badge_category: doctor.category,
            qr_url: qrUrl,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          doctorId: doctor._id,
          name: doctor.name,
          email: doctor.email,
          error: err?.error?.message || err?.message || "Unknown error",
        });

        console.error(
          `Failed to send email to ${doctor.email}:`,
          err?.error?.message || err?.message,
        );
      }
    }

    // ============================================
    // Final Response
    // ============================================
    res.status(200).json({
      success: true,
      message: "Bulk email process completed.",
      total: doctors.length,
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
        "Failed to send bulk emails.",
    });
  }
};

/* ======================================================
   Send Thank-You Email to Single Doctor
   POST /api/doctors/:id/send-thankyou-email
====================================================== */
export const sendSingleDoctorThankYouEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    if (!doctor.email) {
      return res.status(400).json({
        success: false,
        message: "Doctor email is missing.",
      });
    }

    const templateKey =
      "2518b.554b0da719bc314.k1.710856f0-c702-11f1-a810-525400c92439.1a13541e1df";

    if (!templateKey) {
      return res.status(500).json({
        success: false,
        message: "ZEPTO_DOCTOR_THANKYOU_TEMPLATE_KEY is not configured.",
      });
    }

    const response = await sendEmailWithTemplate({
      to: doctor.email,
      name: doctor.name || "Colleague",
      templateKey,
      mergeInfo: {
        doctor_name: doctor.name || "Colleague",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Thank-you email sent successfully.",
      data: {
        doctorId: doctor._id,
        doctorName: doctor.name,
        email: doctor.email,
        response,
      },
    });
  } catch (error) {
    console.error("sendSingleDoctorThankYouEmail error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send thank-you email.",
    });
  }
};

/* ======================================================
   Send Thank-You Email to All Doctors
   POST /api/doctors/send-bulk-thankyou-email
====================================================== */
export const sendBulkDoctorThankYouEmails = async (req, res) => {
  try {
    const templateKey =
      "2518b.554b0da719bc314.k1.710856f0-c702-11f1-a810-525400c92439.1a13541e1df";

    if (!templateKey) {
      return res.status(500).json({
        success: false,
        message: "ZEPTO_DOCTOR_THANKYOU_TEMPLATE_KEY is not configured.",
      });
    }

    const doctors = await Doctor.find().sort({ createdAt: -1 });

    if (!doctors.length) {
      return res.status(404).json({
        success: false,
        message: "No doctors found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;
    const results = [];

    for (const doctor of doctors) {
      try {
        if (!doctor.email) {
          throw new Error("Doctor email is missing.");
        }

        const response = await sendEmailWithTemplate({
          to: doctor.email,
          name: doctor.name || "Colleague",
          templateKey,
          mergeInfo: {
            doctor_name: doctor.name || "Colleague",
          },
        });

        successCount++;

        results.push({
          doctorId: doctor._id,
          name: doctor.name,
          email: doctor.email,
          status: "SENT",
          response,
        });
      } catch (error) {
        failedCount++;

        results.push({
          doctorId: doctor._id,
          name: doctor.name,
          email: doctor.email || "",
          status: "FAILED",
          message:
            error?.error?.message || error?.message || "Email sending failed.",
        });

        console.error(
          `Thank-you email failed for ${doctor.email || doctor._id}:`,
          error?.error?.message || error?.message,
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Bulk thank-you email process completed.",
      total: doctors.length,
      successCount,
      failedCount,
    });
  } catch (error) {
    console.error("sendBulkDoctorThankYouEmails error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk thank-you emails.",
    });
  }
};
