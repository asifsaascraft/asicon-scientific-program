import mongoose from "mongoose";

const PresenterDataSchema = new mongoose.Schema(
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
  },
  { timestamps: true },
);

export default mongoose.models.PresenterData ||
  mongoose.model("PresenterData", PresenterDataSchema);
