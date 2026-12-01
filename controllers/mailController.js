import Mail from "../models/Mail.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Mail
// ==========================
export const createMail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const data = await Mail.create({
      email,
    });

    res.status(201).json({
      success: true,
      message: "Mail created successfully",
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
// Get All Mails
// ==========================
export const getAllMails = async (req, res) => {
  try {
    const dataList = await Mail.find().sort({ createdAt: -1 });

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
// Get Mail By ID
// ==========================
export const getMailById = async (req, res) => {
  try {
    const data = await Mail.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Mail not found",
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
// Update Mail
// ==========================
export const updateMail = async (req, res) => {
  try {
    const { email } = req.body;

    const data = await Mail.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Mail not found",
      });
    }

    if (email !== undefined) {
      data.email = email;
    }

    await data.save();

    res.status(200).json({
      success: true,
      message: "Mail updated successfully",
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
// Delete Mail
// ==========================
export const deleteMail = async (req, res) => {
  try {
    const data = await Mail.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Mail not found",
      });
    }

    await data.deleteOne();

    res.status(200).json({
      success: true,
      message: "Mail deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Mail
// ==========================
export const sendSingleMail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Mail.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Mail not found",
      });
    }

    if (!data.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available.",
      });
    }

    await sendEmailWithTemplate({
      to: data.email,

      templateKey:
        "2518b.554b0da719bc314.k1.8d027a71-bcad-11f1-83b2-8e9a6c33ddc2.1a0f18c5396",

      mergeInfo: {},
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
        error?.error?.message ||
        error?.message ||
        "Failed to send email.",
      error,
    });
  }
};

// ==========================
// Send Email to All Mails
// ==========================
export const sendBulkMails = async (req, res) => {
  try {
    const dataList = await Mail.find({
      email: { $exists: true, $ne: "" },
    });

    if (!dataList.length) {
      return res.status(404).json({
        success: false,
        message: "No mail data found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    for (const data of dataList) {
      try {
        await sendEmailWithTemplate({
          to: data.email,
          templateKey:
            "2518b.554b0da719bc314.k1.8d027a71-bcad-11f1-83b2-8e9a6c33ddc2.1a0f18c5396",

          mergeInfo: {},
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
      message: "Bulk mail process completed.",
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