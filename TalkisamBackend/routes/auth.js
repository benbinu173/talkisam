const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Staff = require("../models/Staff");

const router = express.Router();

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

// login for the super admin
router.post("/admin/login", (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = signToken({ type: "admin", email });
    return res.json({ token, type: "admin", email });
  }

  return res.status(401).json({ message: "Invalid admin credentials" });
});


// checking whether the email is valid or not for the staff
router.post("/staff/check", async (req, res) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();
    const staff = await Staff.findOne({ email });

    if (!staff) {
      return res
        .status(404)
        .json({ message: "This email is not registered. Contact your admin." });
    }

    return res.json({ exists: true, hasPassword: Boolean(staff.password) });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});



// setting up the password for the vaid email which was provided by the admin
router.post("/staff/set-password", async (req, res) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();
    const { password } = req.body;

    if (!password || password.length < 4) {
      return res
        .status(400)
        .json({ message: "Password must be at least 4 characters" });
    }

    const staff = await Staff.findOne({ email });
    if (!staff) {
      return res
        .status(404)
        .json({ message: "This email is not registered. Contact your admin." });
    }
    if (staff.password) {
      return res
        .status(400)
        .json({ message: "Password already set. Please log in." });
    }

    staff.password = await bcrypt.hash(password, 10);
    await staff.save();

    const token = signToken({ type: "staff", id: staff._id });
    return res.json({ token, type: "staff" });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});


// login logic for the staff once all the credentials are validated
router.post("/staff/login", async (req, res) => {
  try {
    const email = (req.body.email || "").toLowerCase().trim();
    const { password } = req.body;

    const staff = await Staff.findOne({ email });
    if (!staff || !staff.password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password || "", staff.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = signToken({ type: "staff", id: staff._id });
    return res.json({ token, type: "staff" });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
