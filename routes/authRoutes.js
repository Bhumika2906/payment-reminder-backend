const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp } = require("../controllers/authController");

// Route to send OTP (for signup or login)
router.post("/send-otp", sendOtp);

// Route to verify OTP and login
router.post("/verify-otp", verifyOtp);

module.exports = router;
