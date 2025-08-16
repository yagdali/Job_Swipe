//controller/jobController.js

const Application = require('../models/Application');
const { Op } = require('sequelize');
const User = require('../models/User');
const Job = require('../models/Job');

exports.getJobsForUser = async (req, res) => {
    try {
      const allJobs = await Job.findAll();
      return res.json(allJobs);
    } catch (err) {
      console.error('🔥 Error fetching jobs:', err);
      return res.status(500).json({ error: 'Failed to fetch jobs' });
    }
  };

function countMatches(jobSkills, userSkills) {
    if (!jobSkills || !userSkills) return 0;
    return jobSkills.filter(skill => userSkills.includes(skill)).length;
}

function isUUID(str) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(str);
}
