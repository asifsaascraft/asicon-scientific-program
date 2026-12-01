import mongoose from "mongoose";

const DataSchema = new mongoose.Schema(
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
    regNum: {
      type: String,
    },

    url: {
      type: String,
      required: [true, "URL is required"],
    },
  },
  { timestamps: true },
);

export default mongoose.models.Data ||
  mongoose.model("Data", DataSchema);
