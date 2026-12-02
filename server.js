// Configure DNS first
import "./config/dns.js";

import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";

import authRoutes from "./routes/authRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import delegateRoutes from "./routes/delegateRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import speakerRoutes from "./routes/speakerRoutes.js";
import panelRoutes from "./routes/panelRoutes.js";
import dataRoutes from "./routes/dataRoutes.js";
import delegateDataRoutes from "./routes/delegateDataRoutes.js";
import mailRoutes from "./routes/mailRoutes.js";
import certificateDataRoutes from "./routes/certificateDataRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import posterRoutes from "./routes/posterRoutes.js";
import oralRoutes from "./routes/oralRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import presenterDataRoutes from "./routes/presenterDataRoutes.js";

await connectDB();

const app = express();

// =======================
// CORS setup for multiple frontends
// =======================
const allowedOrigins = [
  "http://localhost:3000",
  process.env.FRONTEND_URL,
];

const corsOptions = {
  origin: (origin, callback) => {
    // allow any origin (including browser requests)
    callback(null, true);
  },
  credentials: true,
};


app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser()); // Needed to read cookies (refresh token)
app.use(morgan("dev"));
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// =======================
// Health check
// =======================
app.get("/", (req, res) => {
  res.send("Ssession Backend is running ..... ");
});

// =======================
// API Routes
// =======================
app.use("/api/users", authRoutes);
app.use("/api/faculties", facultyRoutes);
app.use("/api/delegates", delegateRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/speakers", speakerRoutes);
app.use("/api/panels", panelRoutes);
app.use("/api/datas", dataRoutes);
app.use("/api/delegate-data", delegateDataRoutes);
app.use("/api/mails", mailRoutes);
app.use("/api/certificate", certificateDataRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/posters", posterRoutes);
app.use("/api/orals", oralRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/presenter-data", presenterDataRoutes);

// =======================
// Start server
// =======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
