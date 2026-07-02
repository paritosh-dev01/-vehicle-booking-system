const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Vehicle = require("../models/Vehicle");
const authMiddleware = require("../middleware/authMiddleware");
// GET ALL BOOKINGS
router.get("/bookings",authMiddleware, async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

// DELETE BOOKING
router.delete("/bookings/:id",authMiddleware,async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted" });
});

// ADD VEHICLE
router.post("/vehicles",authMiddleware, async (req, res) => {
  const vehicle = await Vehicle.create(req.body);
  res.json(vehicle);
});

// DELETE VEHICLE
router.delete("/vehicles/:id",authMiddleware, async (req, res) => {
  await Vehicle.findByIdAndDelete(req.params.id);
  res.json({ message: "Vehicle deleted" });
});

module.exports = router;