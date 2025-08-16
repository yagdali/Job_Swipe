const { Op } = require('sequelize');
const Job = require('../models/Job');
const User = require('../models/User');

exports.getJobsForUser = async (req, res) => {
  const { userId } = req.query;

  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const userSkills = user.skills || [];

    // Fetch all jobs
    const allJobs = await Job.findAll();

    // Sort jobs: matching skills first
    const sortedJobs = allJobs.sort((a, b) => {
      const aMatches = countMatchingSkills(a.skillsRequired, userSkills);
      const bMatches = countMatchingSkills(b.skillsRequired, userSkills);
      return bMatches - aMatches;
    });

    res.json(sortedJobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

// Helper to count overlaps between job's required skills and user's skills
function countMatchingSkills(jobSkills, userSkills) {
  if (!jobSkills || !userSkills) return 0;
  return jobSkills.filter(skill => userSkills.includes(skill)).length;
}
