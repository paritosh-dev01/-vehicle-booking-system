const bookingRoutes = require("./routes/bookingRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const dns = require("dns");

// Use Google DNS instead of local DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();
const Vehicle = require("./models/Vehicle");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("Mongo Error:", err));

app.get("/", (req, res) => {
  res.send("Vehicle Booking Backend Working 🚀");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.get("/test", (req, res) => {
  res.send("SERVER WORKING");
});
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);