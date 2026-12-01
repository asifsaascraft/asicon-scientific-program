import mongoose from "mongoose";

const MailSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true },
);

export default mongoose.models.Mail ||
  mongoose.model("Mail", MailSchema);
