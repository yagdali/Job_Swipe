const Sequelize = require('sequelize');
 
const sequelize = new Sequelize('jobswipe', 'postgres', 'jobswipe2025', {
    dialect: 'postgres',
    host: '34.75.196.203',
    port: 5432
});
 
module.exports = sequelize;