const { DataTypes } = require('sequelize');
const sequelize = require('../config/dbconnect');

const OTP = sequelize.define('OTP', {
  email: DataTypes.STRING,
  otp: DataTypes.STRING,
  expiresAt: DataTypes.DATE
  
});

module.exports = OTP;
