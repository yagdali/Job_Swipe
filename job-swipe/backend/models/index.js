// backend/models/index.js
const Sequelize = require('sequelize');
const sequelize = require('../db');

// 1) Require your model definitions
const UserModel        = require('./User');              
const JobModel         = require('./Job');               
const SkillModel       = require('./Skill');            
const ApplicationModel = require('./Application');      

// 2) Initialize only those that need it
const User        = UserModel;                          
const Job         = JobModel;                           
const Skill       = SkillModel;                          
const Application = ApplicationModel(sequelize);         

// 3) If any of your models define `associate`, call them:
const models = { User, Job, Skill, Application };

Object.values(models)
  .filter(m => typeof m.associate === 'function')
  .forEach(m => m.associate(models));

// 4) Export
module.exports = { Sequelize, sequelize, ...models };