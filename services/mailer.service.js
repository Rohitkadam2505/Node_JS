require('dotenv').config(); // ✅ Load .env file
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASS
  }
});

const sendOtpEmail = async (to, otp) => {

  console.log(process.env.SMTP_EMAIL)
  const mailOptions = {
    from: process.env.SMTP_EMAIL,
    to,
    subject: 'Your OTP Code',
    text: `Your OTP is ${otp}`
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendOtpEmail };




