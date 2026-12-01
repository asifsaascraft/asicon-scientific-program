import Member from "../models/Member.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Member
// ==========================
export const createMember = async (req, res) => {
  try {
    const { name, email, mobile, regNum, qrUrl } = req.body;

    if (!name || !email || !regNum || !qrUrl) {
      return res.status(400).json({
        success: false,
        message: "Name, email, registration number and QR URL are required",
      });
    }

    const member = await Member.create({
      name,
      email,
      mobile,
      regNum,
      qrUrl,
    });

    res.status(201).json({
      success: true,
      message: "Member created successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Members
// ==========================
export const getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Member By ID
// ==========================
export const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Member
// ==========================
export const updateMember = async (req, res) => {
  try {
    const { name, email, mobile, regNum, qrUrl } = req.body;

    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    if (name !== undefined) member.name = name;
    if (email !== undefined) member.email = email;
    if (mobile !== undefined) member.mobile = mobile;
    if (regNum !== undefined) member.regNum = regNum;
    if (qrUrl !== undefined) member.qrUrl = qrUrl;

    await member.save();

    res.status(200).json({
      success: true,
      message: "Member updated successfully",
      data: member,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Member
// ==========================
export const deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    await member.deleteOne();

    res.status(200).json({
      success: true,
      message: "Member deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Send Email to Single Member
// ==========================
export const sendSingleMemberEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const member = await Member.findById(id);

    if (!member) {
      return res.status(404).json({
        success: false,
        message: "Member not found",
      });
    }

    await sendEmailWithTemplate({
      to: member.email,
      name: member.name,
      templateKey:
        "2518b.554b0da719bc314.k1.76e50560-85ed-11f1-b5e7-ae9c7e0b6a9f.19f8abc80b6",
      mergeInfo: {
        member_name: member.name,
        reg_number: member.regNum,
        qr_url: member.qrUrl,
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
        error?.error?.message ||
        error?.message ||
        "Failed to send email.",
      error,
    });
  }
};

// ==========================
// Send Email to All Members
// ==========================
export const sendBulkMemberEmails = async (req, res) => {
  try {
    const members = await Member.find();

    if (!members.length) {
      return res.status(404).json({
        success: false,
        message: "No member found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;
    const failedEmails = [];

    for (const member of members) {
      try {
        await sendEmailWithTemplate({
          to: member.email,
          name: member.name,
          templateKey:
            "2518b.554b0da719bc314.k1.76e50560-85ed-11f1-b5e7-ae9c7e0b6a9f.19f8abc80b6",
          mergeInfo: {
            member_name: member.name,
            reg_number: member.regNum,
            qr_url: member.qrUrl,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          email: member.email,
          error: err?.error?.message || err.message,
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk email process completed.",
      total: members.length,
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
        "Failed to send email.",
      error,
    });
  }
};