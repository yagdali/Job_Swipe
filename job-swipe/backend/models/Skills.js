//backend/models/Skills.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Skill = sequelize.define('Skill', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
}, {
  tableName: 'skills',
  timestamps: false,
});

module.exports = Skill;
