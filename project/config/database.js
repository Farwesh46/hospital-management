const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'sampleDB',      // database name
  'postgres',      // username (must match current_user)
  'admin123', // password of postgres user
  {
    host: '127.0.0.1',
    dialect: 'postgres',
    logging: false
  }
);

module.exports = sequelize;