import mongoose from "mongoose";

const SpeakerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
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

export default mongoose.models.Speaker ||
  mongoose.model("Speaker", SpeakerSchema);
