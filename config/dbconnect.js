const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('test3', 'root', 'Rohit123', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;

