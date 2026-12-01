import mongoose from "mongoose";

const HotelSchema = new mongoose.Schema(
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
    hotel: {
      type: String,
    },
    ciDate: {
      type: String,
    },
    coDate: {
      type: String,
    },
    url: {
      type: String,
      required: [true, "URL is required"],
    },
  },
  { timestamps: true },
);

export default mongoose.models.Hotel ||
  mongoose.model("Hotel", HotelSchema);
