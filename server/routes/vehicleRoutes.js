const express = require("express");
const router = express.Router();

const { getVehicles } = require("../controllers/vehicleController");
const Vehicle = require("../models/Vehicle");
router.get("/", getVehicles);
router.post("/", async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// DELETE vehicle
router.delete("/:id", async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);
    res.json({ message: "Vehicle deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// UPDATE vehicle price
router.put("/:id", async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      {
        pricePerDay: req.body.pricePerDay,
      },
      { new: true }
    );

    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// TOGGLE vehicle availability
router.put("/:id/availability", async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    vehicle.available = !vehicle.available;
    await vehicle.save();

    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;