const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const Token = require('../models/token.model');
const OTP = require('../models/otp.model');
const { sendOtpEmail } = require('./mailer.service');

const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();


const registerUser = async ({ name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

  await OTP.create({ email, otp, expiresAt });
  await sendOtpEmail(email, otp);

  return user;
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error('User not found');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error('Invalid password');

  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

  await OTP.create({ email, otp, expiresAt });
  await sendOtpEmail(email, otp);

  return user;
};

const verifyOtp = async ({ email, otp }) => {
  const otpEntry = await OTP.findOne({ where: { email, otp } });

  if (!otpEntry || otpEntry.expiresAt < new Date()) {
    throw new Error('Invalid or expired OTP');
  }

  await OTP.destroy({ where: { email } });

  const user = await User.findOne({ where: { email } });
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

  await Token.create({ token, userId: user.id });

  return token;
};

module.exports = { registerUser, loginUser, verifyOtp };
