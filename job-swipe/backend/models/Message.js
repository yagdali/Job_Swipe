//backend/models/Message.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Message = sequelize.define('Message', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    field: 'id'
  },
  senderId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'senderId'
  },
  receiverId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'receiverId'
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    field: 'content'
  }
}, {
  tableName: 'messages',
  timestamps: true,    // createdAt will serve as the timestamp
});

module.exports = Message;
