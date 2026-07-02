const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "Wrong password" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    "secretkey",
    { expiresIn: "1d" }
  );

  res.json({ token, message: "Login successful" });
});
// CREATE FIRST ADMIN (Temporary)
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await User.findOne({ email });

    if (existing) {
      return res.json({ message: "User already exists" });
    }

    const user = await User.create({
      email,
      password,
      role: "admin",
    });

    res.json({
      message: "Admin created successfully",
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;