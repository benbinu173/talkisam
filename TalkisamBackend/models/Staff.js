const mongoose = require("mongoose");


// fields required for staff

const staffSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
   
    
    role: { type: String, default: "", trim: true },
    
    password: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Staff", staffSchema);
