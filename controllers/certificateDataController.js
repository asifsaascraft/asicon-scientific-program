
import CertificateData from "../models/CertificateData.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// Use your existing ZeptoMail certificate template
const CERTIFICATE_TEMPLATE_KEY =
  "2518b.554b0da719bc314.k1.5eb37cb0-9231-11f1-acfd-8e9a6c33ddc2.19fdb1e2ffb";

// ==========================
// Create Certificate Data
// ==========================
export const createCertificateData = async (req, res) => {
  try {
    const { name, email, mobile, regNum, certificateUrl } = req.body;

    if (!name || !certificateUrl) {
      return res.status(400).json({
        success: false,
        message: "Name and certificate URL are required",
      });
    }

    const certificateData = await CertificateData.create({
      name,
      email,
      mobile,
      regNum,
      certificateUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Certificate data created successfully",
      data: certificateData,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Certificate Data
// ==========================
export const getAllCertificateData = async (req, res) => {
  try {
    const dataList = await CertificateData.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: dataList.length,
      data: dataList,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Certificate Data By ID
// ==========================
export const getCertificateDataById = async (req, res) => {
  try {
    const certificateData = await CertificateData.findById(
      req.params.id,
    );

    if (!certificateData) {
      return res.status(404).json({
        success: false,
        message: "Certificate data not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: certificateData,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid certificate data ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Certificate Data
// ==========================
export const updateCertificateData = async (req, res) => {
  try {
    const { name, email, mobile, regNum, certificateUrl } = req.body;

    const certificateData = await CertificateData.findById(
      req.params.id,
    );

    if (!certificateData) {
      return res.status(404).json({
        success: false,
        message: "Certificate data not found",
      });
    }

    if (name !== undefined) certificateData.name = name;
    if (email !== undefined) certificateData.email = email;
    if (mobile !== undefined) certificateData.mobile = mobile;
    if (regNum !== undefined) certificateData.regNum = regNum;

    if (certificateUrl !== undefined) {
      certificateData.certificateUrl = certificateUrl;
    }

    await certificateData.save();

    return res.status(200).json({
      success: true,
      message: "Certificate data updated successfully",
      data: certificateData,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid certificate data ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Certificate Data
// ==========================
export const deleteCertificateData = async (req, res) => {
  try {
    const certificateData = await CertificateData.findById(
      req.params.id,
    );

    if (!certificateData) {
      return res.status(404).json({
        success: false,
        message: "Certificate data not found",
      });
    }

    await certificateData.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Certificate data deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid certificate data ID",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Recipient
// ==========================
export const sendSingleCertificateEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const certificateData = await CertificateData.findById(id);

    if (!certificateData) {
      return res.status(404).json({
        success: false,
        message: "Certificate data not found",
      });
    }

    if (!certificateData.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available for this certificate data.",
      });
    }

    await sendEmailWithTemplate({
      to: certificateData.email,
      name: certificateData.name,
      templateKey: "2518b.554b0da719bc314.k1.26e24aa1-d0f7-11f1-8a41-ae9c7e0b6a9f.1a176811c4a",
      mergeInfo: {
        name: certificateData.name,
        url: certificateData.certificateUrl,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Certificate email sent successfully.",
    });
  } catch (error) {
    console.error("sendSingleCertificateEmail error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send certificate email.",
    });
  }
};

// ==========================
// Send Bulk Certificate Emails
// ==========================
export const sendBulkCertificateEmails = async (req, res) => {
  try {
    const dataList = await CertificateData.find({
      email: { $exists: true, $nin: ["", null] },
    }).sort({ createdAt: -1 });

    if (!dataList.length) {
      return res.status(404).json({
        success: false,
        message: "No certificate data with email addresses found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;
    const failedEmails = [];

    for (const certificateData of dataList) {
      try {
        await sendEmailWithTemplate({
          to: certificateData.email,
          name: certificateData.name,
          templateKey: "2518b.554b0da719bc314.k1.26e24aa1-d0f7-11f1-8a41-ae9c7e0b6a9f.1a176811c4a",
          mergeInfo: {
            name: certificateData.name,
            url: certificateData.certificateUrl,
          },
        });

        successCount++;
      } catch (error) {
        failedCount++;

        failedEmails.push({
          id: certificateData._id,
          email: certificateData.email,
          error: error.message,
        });
      }
    }

    return res.status(200).json({
      success: failedCount === 0,
      message: "Bulk certificate email process completed.",
      total: dataList.length,
      successCount,
      failedCount,
      failedEmails,
    });
  } catch (error) {
    console.error("sendBulkCertificateEmails error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.error?.message ||
        error?.message ||
        "Failed to send bulk certificate emails.",
    });
  }
};
