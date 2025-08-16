//backend/models/Skill.js
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

class Skill extends Model {}
Skill.init({
  id:   { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false }
}, {
  sequelize,
  modelName: 'Skill',
  tableName: 'skills',
  timestamps: false
});

Skill.associate = (models) => {
  Skill.belongsToMany(models.User, {
    through: 'user_skills',
    foreignKey:  'skill_id',
    otherKey:    'user_id',
    as:          'users'
  });
};

module.exports = Skill;
