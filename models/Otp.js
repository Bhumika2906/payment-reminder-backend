const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 300 } // expires in 5 mins
});

const Otp = mongoose.model("Otp", otpSchema); //  IMPORTANT

module.exports = Otp; //  THIS IS WHAT YOUR CONTROLLER IMPORTS
