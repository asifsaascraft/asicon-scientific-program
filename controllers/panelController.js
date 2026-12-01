import Panel from "../models/Panel.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Panel
// ==========================
export const createPanel = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      date,
      time,
      hallName,
      role,
      session,
      topic,
      duration,
    } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const panel = await Panel.create({
      name,
      email,
      mobile,
      date,
      time,
      hallName,
      role,
      session,
      topic,
      duration,
    });

    res.status(201).json({
      success: true,
      message: "Panel created successfully",
      data: panel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Panels
// ==========================
export const getAllPanels = async (req, res) => {
  try {
    const panels = await Panel.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: panels.length,
      data: panels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Panel By ID
// ==========================
export const getPanelById = async (req, res) => {
  try {
    const panel = await Panel.findById(req.params.id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panel not found",
      });
    }

    res.status(200).json({
      success: true,
      data: panel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Panel
// ==========================
export const updatePanel = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      date,
      time,
      hallName,
      role,
      session,
      topic,
      duration,
    } = req.body;

    const panel = await Panel.findById(req.params.id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panel not found",
      });
    }

    if (name !== undefined) panel.name = name;
    if (email !== undefined) panel.email = email;
    if (mobile !== undefined) panel.mobile = mobile;
    if (date !== undefined) panel.date = date;
    if (time !== undefined) panel.time = time;
    if (hallName !== undefined) panel.hallName = hallName;
    if (role !== undefined) panel.role = role;
    if (session !== undefined) panel.session = session;
    if (topic !== undefined) panel.topic = topic;
    if (duration !== undefined) panel.duration = duration;

    await panel.save();

    res.status(200).json({
      success: true,
      message: "Panel updated successfully",
      data: panel,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Panel
// ==========================
export const deletePanel = async (req, res) => {
  try {
    const panel = await Panel.findById(req.params.id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panel not found",
      });
    }

    await panel.deleteOne();

    res.status(200).json({
      success: true,
      message: "Panel deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Panel
// ==========================
export const sendSinglePanelEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const panel = await Panel.findById(id);

    if (!panel) {
      return res.status(404).json({
        success: false,
        message: "Panel not found",
      });
    }

    await sendEmailWithTemplate({
      to: panel.email,
      name: panel.name,
      templateKey: "2518b.554b0da719bc314.k1.29709600-880e-11f1-b343-8e9a6c33ddc2.19f98ae3b60",
      mergeInfo: {
        panel_name: panel.name,
        mobile: panel.mobile || "",
        date: panel.date || "",
        time: panel.time || "",
        hall_name: panel.hallName || "",
        role: panel.role || "",
        session: panel.session || "",
        topic: panel.topic || "",
        duration: panel.duration || "",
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
// Send Email to All Panels
// ==========================
export const sendBulkPanelEmails = async (req, res) => {
  try {
    const panels = await Panel.find();

    if (!panels.length) {
      return res.status(404).json({
        success: false,
        message: "No panel found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;
    const failedEmails = [];

    for (const panel of panels) {
      try {
        await sendEmailWithTemplate({
          to: panel.email,
          name: panel.name,
          templateKey: "2518b.554b0da719bc314.k1.29709600-880e-11f1-b343-8e9a6c33ddc2.19f98ae3b60",
          mergeInfo: {
            panel_name: panel.name,
            mobile: panel.mobile || "",
            date: panel.date || "",
            time: panel.time || "",
            hall_name: panel.hallName || "",
            role: panel.role || "",
            session: panel.session || "",
            topic: panel.topic || "",
            duration: panel.duration || "",
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          email: panel.email,
          error: err.message,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk email process completed.",
      total: panels.length,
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