const express = require('express');
const { Op } = require('sequelize');
const Message = require('../models/Message');

const router = express.Router();

// GET /api/messages/:userA/:userB
router.get('/:userA/:userB', async (req, res) => {
  const { userA, userB } = req.params;
  try {
    const history = await Message.findAll({
      where: {
        [Op.or]: [
          { senderId: userA, receiverId: userB },
          { senderId: userB, receiverId: userA }
        ]
      },
      order: [['createdAt', 'ASC']],
    });
    res.json(history);
  } catch (err) {
    console.error('Fetch messages error:', err);
    res.status(500).json({ error: 'Could not load messages' });
  }
});

module.exports = router;
