import mongoose from "mongoose";

const DelegateDataSchema = new mongoose.Schema(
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
  },
  { timestamps: true },
);

export default mongoose.models.DelegateData ||
  mongoose.model("DelegateData", DelegateDataSchema);
