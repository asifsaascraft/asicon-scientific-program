import Delegate from "../models/Delegate.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";




// ==========================
// Create Delegate
// ==========================
export const createDelegate = async (req, res) => {
  try {
    const { name, email, mobile, regNum, category } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    if (!regNum) {
      return res.status(400).json({
        success: false,
        message: "Registration number is required",
      });
    }

    const delegate = await Delegate.create({
      name,
      email,
      mobile,
      regNum,
      category,
    });

    res.status(201).json({
      success: true,
      message: "Delegate created successfully",
      data: delegate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Delegates
// ==========================
export const getAllDelegates = async (req, res) => {
  try {
    const delegates = await Delegate.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: delegates.length,
      data: delegates,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Delegate By ID
// ==========================
export const getDelegateById = async (req, res) => {
  try {
    const delegate = await Delegate.findById(req.params.id);

    if (!delegate) {
      return res.status(404).json({
        success: false,
        message: "Delegate not found",
      });
    }

    res.status(200).json({
      success: true,
      data: delegate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Delegate
// ==========================
export const updateDelegate = async (req, res) => {
  try {
    const { name, email, mobile, regNum, category } = req.body;

    const delegate = await Delegate.findById(req.params.id);

    if (!delegate) {
      return res.status(404).json({
        success: false,
        message: "Delegate not found",
      });
    }

    if (name !== undefined) delegate.name = name;
    if (email !== undefined) delegate.email = email;
    if (mobile !== undefined) delegate.mobile = mobile;
    if (regNum !== undefined) delegate.regNum = regNum;
    if (category !== undefined) delegate.category = category;

    await delegate.save();

    res.status(200).json({
      success: true,
      message: "Delegate updated successfully",
      data: delegate,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Delegate
// ==========================
export const deleteDelegate = async (req, res) => {
  try {
    const delegate = await Delegate.findById(req.params.id);

    if (!delegate) {
      return res.status(404).json({
        success: false,
        message: "Delegate not found",
      });
    }

    await delegate.deleteOne();

    res.status(200).json({
      success: true,
      message: "Delegate deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Delegate
// ======================================================
export const sendSingleDelegateEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const delegate = await Delegate.findById(id);

    if (!delegate) {
      return res.status(404).json({
        success: false,
        message: "Delegate not found",
      });
    }

    // Check email
    if (!delegate.email) {
      return res.status(400).json({
        success: false,
        message: "Delegate email is missing",
      });
    }

    // Send email
    await sendEmailWithTemplate({
      to: delegate.email,
      name: delegate.name,

      templateKey:
        "2518b.554b0da719bc314.k1.88eb52b0-de66-11f1-a5dc-62df313bf14d.1a1ce8d735b",

      mergeInfo: {
        delegate_name: delegate.name,
        delegate_email: delegate.email,
      },
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully.",
      data: {
        delegateName: delegate.name,
        email: delegate.email,
      },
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

// ======================================================
// Send Email to All Delegates
// ======================================================
export const sendBulkDelegateEmails = async (req, res) => {
  try {
    const delegates = await Delegate.find();

    if (!delegates.length) {
      return res.status(404).json({
        success: false,
        message: "No delegate found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send email one by one
    for (const delegate of delegates) {
      try {
        // ============================================
        // Validate email
        // ============================================
        if (!delegate.email) {
          throw new Error("Delegate email is missing");
        }

        // ============================================
        // Send Email
        // ============================================
        await sendEmailWithTemplate({
          to: delegate.email,
          name: delegate.name,

          templateKey:
            "2518b.554b0da719bc314.k1.88eb52b0-de66-11f1-a5dc-62df313bf14d.1a1ce8d735b",

          mergeInfo: {
            delegate_name: delegate.name,
            delegate_email: delegate.email,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          delegateId: delegate._id,
          name: delegate.name,
          email: delegate.email,
          error: err?.error?.message || err?.message || "Unknown error",
        });

        console.error(
          `Failed to send email to ${delegate.email}:`,
          err?.error?.message || err?.message,
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk email process completed.",
      total: delegates.length,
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
