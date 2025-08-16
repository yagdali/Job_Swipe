const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authenticateToken = require('../middleware/authMiddleware');
const Skill = require('../models/Skills');
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/verifyToken');


router.get('/users', verifyToken, userController.getAllUsers);
router.get('/skills', userController.getSkills);
router.put('/users/:id/skills', userController.updateUserSkills);

// Skills routes
router.get('/skills', userController.getSkills);
router.put('/users/:id/skills', userController.updateUserSkills);

// User routes
router.get('/users/:id', authenticateToken, userController.getUser);
router.put('/users/:id', authenticateToken, userController.updateUser);
router.get('/:id', authenticateToken, userController.getUser);

router.put('/:id', authenticateToken, async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await user.update(req.body); 
    res.json(user);              
  } catch (err) {
    console.error('Failed to update user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});



module.exports = router;
