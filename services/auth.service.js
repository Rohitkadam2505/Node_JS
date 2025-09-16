// services/auth.service.js
const User = require("../models/user.model");
// const { User } = require("../models/user.model"); // adjust path
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const crypto = require("crypto");

// In-memory OTP storage (use DB in real projects)
let otpStore = {};

// Nodemailer transporter (configure with Gmail SMTP or other)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // your email
    pass: process.env.EMAIL_PASS, // your app password
  },
});

// Generate 6-digit OTP
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ====== Register User ======
exports.registerUser = async (data) => {
  const { email, password } = data;

  // Check if user already exists
  const existingUser = await User.findOne({ where: { email } });
  // console.log("hiii", data);

  if (existingUser) throw new Error("User already exists");

  // Create user
  const user = await User.create({ email, password });

  // Generate OTP
  const otp = generateOtp();
  otpStore[email] = otp;

  // Send OTP
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify your account",
    text: `Your OTP is ${otp}`,
  });

  return user;
};

// ====== Login User ======
exports.loginUser = async (data) => {
  const { email, password } = data;
  console.log("emeil", email);
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");

  if (user.password !== password) throw new Error("Invalid password");

  // Generate OTP
  const otp = generateOtp();
  otpStore[email] = otp;

  // Send OTP
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Login OTP",
    text: `Your OTP is ${otp}`,
  });

  return user;
};

// ====== Verify OTP ======
exports.verifyOtp = async (data) => {
  const { email, otp } = data;

  if (!otpStore[email] || otpStore[email] !== otp) {
    throw new Error("Invalid or expired OTP");
  }

  // Clear OTP after verification
  delete otpStore[email];

  // Generate JWT token
  const token = jwt.sign({ email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  return token;
};
