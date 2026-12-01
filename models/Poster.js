import mongoose from "mongoose";

const PosterSchema = new mongoose.Schema(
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

export default mongoose.models.Poster ||
  mongoose.model("Poster", PosterSchema);
