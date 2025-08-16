//backend/models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: 
  { type: DataTypes.STRING, 
    allowNull: false },
}, {
  tableName: 'users', // Match your database table name
  timestamps: false, // Set true if your table has `createdAt` and `updatedAt`
});

// models/User.js
User.associate = (models) => {
  User.belongsToMany(models.Skill, {
    through: 'user_skills',
    foreignKey:  'user_id',   // the exact column in your user_skills table
    otherKey:    'skill_id',  // the exact column in your user_skills table
    as:          'skills'     // optional: makes include use `user.skills`
  });
};


module.exports = User;