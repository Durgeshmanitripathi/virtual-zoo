const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_DATABASE, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
  port: process.env.DB_PORT || 3306,
  logging: false
});

const Animal = sequelize.define('Animal', {
  id: { type: DataTypes.INTEGER, primaryKey:true, autoIncrement:true },
  name: { type: DataTypes.STRING, allowNull: false },
  species: { type: DataTypes.STRING },
  category: { type: DataTypes.STRING },
  image_url: { type: DataTypes.TEXT },
  description: { type: DataTypes.TEXT },
  habitat: { type: DataTypes.STRING },
  diet: { type: DataTypes.STRING }
}, { tableName: 'animals', timestamps:true });

module.exports = { sequelize, Animal };
