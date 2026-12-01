import mongoose from "mongoose";

const DelegateSchema = new mongoose.Schema(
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
      required: [true, "Registration number is required"],
    },
    category: {
      type: String,
    },
  },
  { timestamps: true },
);

export default mongoose.models.Delegate ||
  mongoose.model("Delegate", DelegateSchema);
