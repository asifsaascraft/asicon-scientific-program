import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema(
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

export default mongoose.models.Doctor ||
  mongoose.model("Doctor", DoctorSchema);
