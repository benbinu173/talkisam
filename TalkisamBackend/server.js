require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const staffRoutes = require("./routes/staff");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Talkisam  Backend API is running"));
app.use("/api/auth", authRoutes);
app.use("/api/staff", staffRoutes);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server on ${PORT}`));
});
