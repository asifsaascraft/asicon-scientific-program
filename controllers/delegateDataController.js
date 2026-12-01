import DelegateData from "../models/DelegateData.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Delegate Data
// ==========================
export const createDelegateData = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const data = await DelegateData.create({
      name,
      email,
      mobile,
    });

    res.status(201).json({
      success: true,
      message: "Delegate data created successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Delegate Data
// ==========================
export const getAllDelegateData = async (req, res) => {
  try {
    const dataList = await DelegateData.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: dataList.length,
      data: dataList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Delegate Data By ID
// ==========================
export const getDelegateDataById = async (req, res) => {
  try {
    const data = await DelegateData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Delegate data not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Delegate Data
// ==========================
export const updateDelegateData = async (req, res) => {
  try {
    const { name, email, mobile } = req.body;

    const data = await DelegateData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Delegate data not found",
      });
    }

    if (name !== undefined) data.name = name;
    if (email !== undefined) data.email = email;
    if (mobile !== undefined) data.mobile = mobile;

    await data.save();

    res.status(200).json({
      success: true,
      message: "Delegate data updated successfully",
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Delegate Data
// ==========================
export const deleteDelegateData = async (req, res) => {
  try {
    const data = await DelegateData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Delegate data not found",
      });
    }

    await data.deleteOne();

    res.status(200).json({
      success: true,
      message: "Delegate data deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Delegate
// ==========================
export const sendSingleDelegateDataEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await DelegateData.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Delegate data not found",
      });
    }

    if (!data.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available for this delegate.",
      });
    }

    await sendEmailWithTemplate({
      to: data.email,
      name: data.name,

      // Replace this with your Delegate email template key
      templateKey: "2518b.554b0da719bc314.k1.9ccb31c1-ad05-11f1-8b6f-62df313bf14d.1a08af1e6db",

      mergeInfo: {
        name: data.name,
      },
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error?.error?.message || error?.message || "Failed to send email.",
      error,
    });
  }
};

// ==========================
// Send Email to All Delegates
// ==========================
export const sendBulkDelegateDataEmails = async (req, res) => {
  try {
    const dataList = await DelegateData.find({
      email: { $exists: true, $ne: "" },
    });

    if (!dataList.length) {
      return res.status(404).json({
        success: false,
        message: "No delegate data with email found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;
    const failedEmails = [];

    for (const data of dataList) {
      try {
        await sendEmailWithTemplate({
          to: data.email,
          name: data.name,

          // Replace this with your Delegate email template key
          templateKey: "2518b.554b0da719bc314.k1.9ccb31c1-ad05-11f1-8b6f-62df313bf14d.1a08af1e6db",

          mergeInfo: {
            name: data.name,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          email: data.email,
          error: err.message,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk delegate email process completed.",
      total: dataList.length,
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
      error,
    });
  }
};
