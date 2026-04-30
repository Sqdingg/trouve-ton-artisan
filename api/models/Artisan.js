const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Artisan = sequelize.define('Artisan', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING, allowNull: false },
  note: { type: DataTypes.DECIMAL(3,1) },
  ville: { type: DataTypes.STRING },
  a_propos: { type: DataTypes.TEXT },
  email: { type: DataTypes.STRING },
  site_web: { type: DataTypes.STRING },
  top: { type: DataTypes.TINYINT, defaultValue: 0 },
  id_specialite: { type: DataTypes.INTEGER, allowNull: false },
}, { tableName: 'artisan', timestamps: false });

module.exports = Artisan;