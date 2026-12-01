import mongoose from "mongoose";

const PanelSchema = new mongoose.Schema(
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
      trim: true,
    },
    date: {
      type: String,
    },
    time: {
      type: String,
    },
    hallName: {
      type: String,
    },
    role: {
      type: String,
    },
    session: {
      type: String,
    },
    topic: {
      type: String,
    },
    duration: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.models.Panel || mongoose.model("Panel", PanelSchema);
