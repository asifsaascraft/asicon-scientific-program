import mongoose from "mongoose";

const CertificateDataSchema = new mongoose.Schema(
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
    certificateUrl: {
      type: String,
      required: [true, "QR URL is required"],
    },
  },
  { timestamps: true },
);

export default mongoose.models.CertificateData ||
  mongoose.model("CertificateData", CertificateDataSchema);
