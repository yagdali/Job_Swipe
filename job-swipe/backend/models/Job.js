//backend/models/Job.js
'use strict';
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../db');

class Job extends Model {}

Job.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    field: 'id'
  },
  jobTitle: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'jobTitle'       
  },
  jobDescription: {
    type: DataTypes.TEXT,
    field: 'jobDescription'
  },
  jobBoss: {
    type: DataTypes.STRING,
    field: 'jobBoss'
  },
  jobStory: {
    type: DataTypes.TEXT,
    field: 'jobStory'
  },
  imageUrl: {
    type: DataTypes.STRING,
    field: 'imageUrl'
  },

  skillsRequired: {
     type: DataTypes.ARRAY(DataTypes.STRING),
     field: 'skillsRequired'
  },
}, {
  sequelize,
  modelName: 'Job',
  tableName: 'jobs',
  timestamps: true,
  underscored: false        
});

module.exports = Job;
