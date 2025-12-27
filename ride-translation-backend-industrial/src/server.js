require("dotenv").config();

const express = require("express");
const cors = require("cors");

console.log("🚀 SERVER FILE LOADED");

const app = express();

// ✅ allow Lovable frontend
app.use(cors());

// ✅ REQUIRED for Base64 audio
app.use(express.json({ limit: "50mb" }));

const preferenceRoute = require("./routes/preference.route");
const translateRoute = require("./routes/translate.route");
const speechRoute = require("./routes/speech.route");

// Health check
app.get("/", (req, res) => {
  res.send("Backend running");
});

// Routes
app.use("/api/preference", preferenceRoute);
app.use("/api/translate", translateRoute);
app.use("/api", speechRoute);

// ✅ CLOUD SAFE
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server listening on port ${PORT}`);
});
