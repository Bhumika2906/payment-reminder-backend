const nodemailer = require("nodemailer");

// Create reusable transporter object using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your Gmail address
    pass: process.env.EMAIL_PASS  // your Gmail App Password
  },
});

// Function to send OTP email
exports.sendOtp = async (email, otp) => {
  const mailOptions = {
    from: `"Payment Reminder App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "🔐 Your OTP for Payment Reminder App",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>👋 Hello!</h2>
        <p>Here's your OTP to continue signing in to the Payment Reminder App:</p>
        <h1 style="color: #2e86de;">${otp}</h1>
        <p>This OTP is valid for <strong>5 minutes</strong>.</p>
        <hr>
        <p style="font-size: 0.9em; color: #666;">If you didn't request this, you can safely ignore this email.</p>
      </div>
    `,
  };

  // Send email
  await transporter.sendMail(mailOptions);
};
