const express = require("express");
const Staff = require("../models/Staff");
const { verifyToken, adminOnly, staffOnly } = require("../middleware/auth");

const router = express.Router();

/* ----------------------------- Admin endpoints ---------------------------- */

router.get("/", verifyToken, adminOnly, async (req, res) => {
  try {
    const staff = await Staff.find().sort({ createdAt: -1 });
    const safe = staff.map((s) => ({
      _id: s._id,
      name: s.name,
      email: s.email,
      role: s.role,
      hasPassword: Boolean(s.password),
      createdAt: s.createdAt,
    }));
    res.json(safe);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


router.post("/", verifyToken, adminOnly, async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").toLowerCase().trim();
    const role = (req.body.role || "").trim();

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const exists = await Staff.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "A staff with this email already exists" });
    }

    const staff = await Staff.create({ name, email, role });
    const { password, ...safe } = staff.toObject();
    res.status(201).json(safe);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});


router.put("/:id", verifyToken, adminOnly, async (req, res) => {
  try {
    const update = {};
    if (req.body.name !== undefined) update.name = req.body.name.trim();
    if (req.body.role !== undefined) update.role = req.body.role.trim();
    if (req.body.email !== undefined)
      update.email = req.body.email.toLowerCase().trim();

    const staff = await Staff.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json(staff);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "A staff with this email already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
});


//  the delete logic for the admin to delete staff
router.delete("/:id", verifyToken, adminOnly, async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json({ message: "Staff deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* -------------------------- Staff  endpoints -------------------------- */


// this is the endpoint for viewing the staff details when we enter the login cred
router.get("/me/details", verifyToken, staffOnly, async (req, res) => {
  try {
    const staff = await Staff.findById(req.user.id).select("-password");
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

//  this is the logic for if the staf wants to update the details
router.put("/me/details", verifyToken, staffOnly, async (req, res) => {
  try {
    const update = {};
    if (req.body.name !== undefined) update.name = req.body.name.trim();
    if (req.body.role !== undefined) update.role = req.body.role.trim();

    const staff = await Staff.findByIdAndUpdate(req.user.id, update, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!staff) return res.status(404).json({ message: "Staff not found" });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
