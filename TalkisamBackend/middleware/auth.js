const jwt = require("jsonwebtoken");


const verifyToken = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Allow only the super admin.
const adminOnly = (req, res, next) => {
  if (req.user?.type !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

// Allow only logged-in staff.
const staffOnly = (req, res, next) => {
  if (req.user?.type !== "staff") {
    return res.status(403).json({ message: "Staff access only" });
  }
  next();
};

module.exports = { verifyToken, adminOnly, staffOnly };
