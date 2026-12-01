import mongoose from "mongoose";

const OralSchema = new mongoose.Schema(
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
    abstractId: {
      type: String,
    },
    abstractTitle: {
      type: String,
    },
    track: {
      type: String,
    },
    date: {
      type: String,
    },
    time: {
      type: String,
    },
    hall: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.models.Oral ||
  mongoose.model("Oral", OralSchema);
