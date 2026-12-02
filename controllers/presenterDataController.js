
import PresenterData from "../models/PresenterData.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Presenter Data
// ==========================
export const createPresenterData = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const data = await PresenterData.create({
      name,
      email,
    });

    res.status(201).json({
      success: true,
      message: "Presenter data created successfully",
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
// Get All Presenter Data
// ==========================
export const getAllPresenterData = async (req, res) => {
  try {
    const dataList = await PresenterData.find().sort({ createdAt: -1 });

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
// Get Presenter Data By ID
// ==========================
export const getPresenterDataById = async (req, res) => {
  try {
    const data = await PresenterData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Presenter data not found",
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
// Update Presenter Data
// ==========================
export const updatePresenterData = async (req, res) => {
  try {
    const { name, email } = req.body;

    const data = await PresenterData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Presenter data not found",
      });
    }

    if (name !== undefined) data.name = name;
    if (email !== undefined) data.email = email;

    await data.save();

    res.status(200).json({
      success: true,
      message: "Presenter data updated successfully",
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
// Delete Presenter Data
// ==========================
export const deletePresenterData = async (req, res) => {
  try {
    const data = await PresenterData.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Presenter data not found",
      });
    }

    await data.deleteOne();

    res.status(200).json({
      success: true,
      message: "Presenter data deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Presenter
// ==========================
export const sendSinglePresenterDataEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await PresenterData.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Presenter data not found",
      });
    }

    if (!data.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available for this presenter.",
      });
    }

    await sendEmailWithTemplate({
      to: data.email,
      name: data.name,

      templateKey:
        "2518b.554b0da719bc314.k1.d6754e30-ee12-11f1-abd7-d2cf08f4ca8c.1a235447a93",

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
// Send Email to All Presenters
// ==========================
export const sendBulkPresenterDataEmails = async (req, res) => {
  try {
    const dataList = await PresenterData.find({
      email: { $exists: true, $ne: "" },
    });

    if (!dataList.length) {
      return res.status(404).json({
        success: false,
        message: "No presenter data with email found.",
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

          templateKey:
            "2518b.554b0da719bc314.k1.d6754e30-ee12-11f1-abd7-d2cf08f4ca8c.1a235447a93",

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
      message: "Bulk presenter email process completed.",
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
