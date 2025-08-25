const { DataTypes } = require('sequelize');
const sequelize = require('../config/dbconnect');
const User = require('./user.model');

const Token = sequelize.define('Token', {
  token: DataTypes.STRING,
  userId: {
    type: DataTypes.UUID,
    references: {
      model: User,
      key: 'id'
    }
  }
});

module.exports = Token;
