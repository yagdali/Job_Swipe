// controllers/applicationController.js
const { Application, Job } = require('../models');

exports.create = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId, status } = req.body;
    if (!jobId) return res.status(400).json({ message: 'jobId is required' });

    const [application, created] = await Application.findOrCreate({
      where: { userId, jobId },
      defaults: { status }
    });

    if (!created) {
      return res.status(409).json({ message: 'You have already applied to this job.' });
    }
    return res.status(201).json(application);

  } catch (err) {
    console.error('❌ createApplication:', err);
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Duplicate application.' });
    }
    return res.status(500).json({ message: 'Failed to save application' });
  }
};


// controllers/applicationController.js
exports.listByUser = async (req, res) => {
  try {
    const userId = req.user.id;                 
    const apps   = await Application.findAll({
      where: { userId },                        
      include: [{ model: Job, as: 'Job' }],
      order: [['createdAt', 'DESC']]
    });
    return res.json(apps);
  } catch (err) {
    console.error('❌ listApplications:', err);
    return res.status(500).json({ message: 'Failed to fetch applications' });
  }
};
