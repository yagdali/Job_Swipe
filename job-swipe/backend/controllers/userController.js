const User = require('../models/User');
const Skill = require('../models/Skills');

User.belongsToMany(Skill, { through: 'user_skills', foreignKey: 'user_id' });
Skill.belongsToMany(User, { through: 'user_skills', foreignKey: 'skill_id' });


exports.getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [{
        model: Skill,
        attributes: ['id', 'name'],
        through: { attributes: [] } // remove junction table details
      }]
    });

    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json(user);
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    // only return id & name (no password)
    const users = await User.findAll({
      attributes: ['id', 'name']
    });
    res.json(users);
  } catch (err) {
    console.error('❌ getAllUsers:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

exports.updateUser = async (req, res) => {
  try {
    await User.update(req.body, {
      where: { id: req.params.id }
    });
    res.status(200).json({ message: 'User updated successfully' });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ error: 'Update failed' });
  }
};


exports.updateUserSkills = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const skills = req.body.skills || []; 
    const skillRecords = await Skill.findAll({ where: { id: skills } });

    await user.setSkills(skillRecords); 

    res.json({ message: "Skills updated" });
  } catch (err) {
    console.error("Error updating skills:", err);
    res.status(500).json({ error: 'Failed to update skills' });
  }
};

exports.getSkills = async (req, res) => {
  try {
    const skills = await Skill.findAll();
    res.json(skills);
  } catch (err) {
    console.error("Error fetching skills:", err);
    res.status(500).json({ error: 'Failed to fetch skills' });
  }
};
