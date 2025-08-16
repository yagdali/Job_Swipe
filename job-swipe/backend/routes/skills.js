// routes/skills.js
const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const authenticate = require('../middleware/authMiddleware'); 

// GET all skills
// Protect the skill route
router.get('/', authenticate, async (req, res) => {
  try {
    const skills = await Skill.findAll();
    res.json(skills);
  } catch (err) {
    console.error("Error fetching skills:", err);
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
});

module.exports = router;
