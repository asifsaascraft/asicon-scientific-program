import Data from "../models/Data.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Data
// ==========================
export const createData = async (req, res) => {
  try {
    const { name, email, mobile, regNum, url } = req.body;

    if (!name || !url) {
      return res.status(400).json({
        success: false,
        message: "Name and certificate URL are required",
      });
    }

    const data = await Data.create({
      name,
      email,
      mobile,
      regNum,
      url,
    });

    res.status(201).json({
      success: true,
      message: "Data created successfully",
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
// Get All Data
// ==========================
export const getAllData = async (req, res) => {
  try {
    const dataList = await Data.find().sort({ createdAt: -1 });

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
// Get Data By ID
// ==========================
export const getDataById = async (req, res) => {
  try {
    const data = await Data.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Data not found",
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
// Update Data
// ==========================
export const updateData = async (req, res) => {
  try {
    const { name, email, mobile, regNum, url } = req.body;

    const data = await Data.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Data not found",
      });
    }

    if (name !== undefined) data.name = name;
    if (email !== undefined) data.email = email;
    if (mobile !== undefined) data.mobile = mobile;
    if (regNum !== undefined) data.regNum = regNum;

    if (url !== undefined) {
      data.url = url;
    }

    await data.save();

    res.status(200).json({
      success: true,
      message: "Data updated successfully",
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
// Delete Data
// ==========================
export const deleteData = async (req, res) => {
  try {
    const data = await Data.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Data not found",
      });
    }

    await data.deleteOne();

    res.status(200).json({
      success: true,
      message: "Data deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Data
// ==========================
export const sendSingleDataEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Data.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Data not found",
      });
    }

    if (!data.email) {
      return res.status(400).json({
        success: false,
        message: "Email not available for this data.",
      });
    }

    await sendEmailWithTemplate({
      to: data.email,
      name: data.name,
      templateKey:
        "2518b.554b0da719bc314.k1.bec84310-e763-11f1-abd7-d2cf08f4ca8c.1a20976a9c1",
      mergeInfo: {
        name: data.name,
        url: data.url,
        regNum: data.regNum,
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
// Send Email to All Data
// ==========================
export const sendBulkDataEmails = async (req, res) => {
  try {
    const dataList = await Data.find({
      email: { $exists: true, $ne: "" },
    });

    if (!dataList.length) {
      return res.status(404).json({
        success: false,
        message: "No data found.",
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
            "2518b.554b0da719bc314.k1.bec84310-e763-11f1-abd7-d2cf08f4ca8c.1a20976a9c1",
          mergeInfo: {
            name: data.name,
            url: data.url,
            regNum: data.regNum,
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
      message: "Bulk email process completed.",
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
        error?.error?.message || error?.message || "Failed to send email.",
      error,
    });
  }
};