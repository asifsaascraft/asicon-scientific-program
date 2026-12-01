import Speaker from "../models/Speaker.js";
import sendEmailWithTemplate from "../utils/sendEmail.js";

// ==========================
// Create Speaker
// ==========================
export const createSpeaker = async (req, res) => {
  try {
    const { name, email, mobile, date, time, hallName, role, session, topic, duration } =
      req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const speaker = await Speaker.create({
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
      message: "Speaker created successfully",
      data: speaker,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Speakers
// ==========================
export const getAllSpeakers = async (req, res) => {
  try {
    const speakers = await Speaker.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: speakers.length,
      data: speakers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Speaker By ID
// ==========================
export const getSpeakerById = async (req, res) => {
  try {
    const speaker = await Speaker.findById(req.params.id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: "Speaker not found",
      });
    }

    res.status(200).json({
      success: true,
      data: speaker,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Speaker
// ==========================
export const updateSpeaker = async (req, res) => {
  try {
    const { name, email, mobile, date, time, hallName, role, session, topic } =
      req.body;

    const speaker = await Speaker.findById(req.params.id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: "Speaker not found",
      });
    }

    if (name !== undefined) speaker.name = name;
    if (email !== undefined) speaker.email = email;
    if (mobile !== undefined) speaker.mobile = mobile;
    if (date !== undefined) speaker.date = date;
    if (time !== undefined) speaker.time = time;
    if (hallName !== undefined) speaker.hallName = hallName;
    if (role !== undefined) speaker.role = role;
    if (session !== undefined) speaker.session = session;
    if (topic !== undefined) speaker.topic = topic;
    if (duration !== undefined) speaker.duration = duration;

    await speaker.save();

    res.status(200).json({
      success: true,
      message: "Speaker updated successfully",
      data: speaker,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Speaker
// ==========================
export const deleteSpeaker = async (req, res) => {
  try {
    const speaker = await Speaker.findById(req.params.id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: "Speaker not found",
      });
    }

    await speaker.deleteOne();

    res.status(200).json({
      success: true,
      message: "Speaker deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================================
// Send Email to Single Speaker
// ======================================================
export const sendSingleSpeakerEmail = async (req, res) => {
  try {
    const { id } = req.params;

    const speaker = await Speaker.findById(id);

    if (!speaker) {
      return res.status(404).json({
        success: false,
        message: "Speaker not found",
      });
    }

    // Check email
    if (!speaker.email) {
      return res.status(400).json({
        success: false,
        message: "Speaker email is missing",
      });
    }

    // Send email
    await sendEmailWithTemplate({
      to: speaker.email,
      name: speaker.name,

      // Replace this with your actual Speaker email template key
      templateKey: "2518b.554b0da719bc314.k1.7ddaff42-a29f-11f1-9034-525400c92439.1a046cb6d2f",

      mergeInfo: {
        speaker_name: speaker.name,
        speaker_email: speaker.email,
        speaker_mobile: speaker.mobile,
        speaker_date: speaker.date,
        speaker_time: speaker.time,
        speaker_hall_name: speaker.hallName,
        speaker_role: speaker.role,
        speaker_session: speaker.session,
        speaker_topic: speaker.topic,
        speaker_duration: speaker.duration,
      },
    });

    res.status(200).json({
      success: true,
      message: "Email sent successfully.",
      data: {
        speakerName: speaker.name,
        email: speaker.email,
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
// Send Email to All Speakers
// ======================================================
export const sendBulkSpeakerEmails = async (req, res) => {
  try {
    // Get all speakers
    const speakers = await Speaker.find();

    if (!speakers.length) {
      return res.status(404).json({
        success: false,
        message: "No speaker found.",
      });
    }

    let successCount = 0;
    let failedCount = 0;

    const failedEmails = [];

    // Send email one by one
    for (const speaker of speakers) {
      try {
        // ============================================
        // Validate email
        // ============================================
        if (!speaker.email) {
          throw new Error("Speaker email is missing");
        }

        // ============================================
        // Send Email
        // ============================================
        await sendEmailWithTemplate({
          to: speaker.email,
          name: speaker.name,

          // Replace this with your actual Speaker email template key
          templateKey: "2518b.554b0da719bc314.k1.7ddaff42-a29f-11f1-9034-525400c92439.1a046cb6d2f",

          mergeInfo: {
            speaker_name: speaker.name,
            speaker_email: speaker.email,
            speaker_mobile: speaker.mobile,
            speaker_date: speaker.date,
            speaker_time: speaker.time,
            speaker_hall_name: speaker.hallName,
            speaker_role: speaker.role,
            speaker_session: speaker.session,
            speaker_topic: speaker.topic,
            speaker_duration: speaker.duration,
          },
        });

        successCount++;
      } catch (err) {
        failedCount++;

        failedEmails.push({
          speakerId: speaker._id,
          name: speaker.name,
          email: speaker.email,
          error: err?.error?.message || err?.message || "Unknown error",
        });

        console.error(
          `Failed to send email to ${speaker.email}:`,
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
      total: speakers.length,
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
