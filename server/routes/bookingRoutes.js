const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Vehicle = require("../models/Vehicle");

// GET all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("vehicleId");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET bookings by customer name
router.get("/user/:name", async (req, res) => {
  try {
    const bookings = await Booking.find({
      customerName: req.params.name,
    }).populate("vehicleId");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE booking
router.post("/", async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    await Vehicle.findByIdAndUpdate(req.body.vehicleId, {
  available: false,
});
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE booking
router.delete("/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;