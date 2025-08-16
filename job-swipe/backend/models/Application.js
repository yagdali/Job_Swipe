// models/Application.js
'use strict';
const { Model, DataTypes } = require('sequelize');

class Application extends Model {
  static associate(models) {
    Application.belongsTo(models.User, { foreignKey: 'userid', as: 'user' });
    Application.belongsTo(models.Job,  { foreignKey: 'jobid',  as: 'Job'  });
  }
}

module.exports = (sequelize) => {
  Application.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      field: 'id'
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'userid',      
    },
    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'jobid',       
    },
    status: {
      type: DataTypes.ENUM('applied', 'rejected'),
      allowNull: false,
      field: 'status',
    },
    createdAt: {
      type: DataTypes.DATE,
      field: 'createdat'
    },
    updatedAt: {
      type: DataTypes.DATE,
      field: 'updatedat'
    }
  }, {
    sequelize,
    modelName: 'Application',
    tableName: 'applications',
    timestamps: false,     
    indexes: [
      { unique: true, fields: ['userid','jobid'] }
    ]
  });

  return Application;
};
