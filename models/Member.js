import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
    },
    regNum: {
      type: String,
      required: [true, "Registration number is required"],
    },
    qrUrl: {
      type: String,
      required: [true, "QR URL is required"],
    },
  },
  { timestamps: true },
);

export default mongoose.models.Member ||
  mongoose.model("Member", MemberSchema);
