import mongoose from "mongoose";

const RegistrationSchema = new mongoose.Schema(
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
    }
  },
  { timestamps: true },
);

export default mongoose.models.Registration ||
  mongoose.model("Registration", RegistrationSchema);
