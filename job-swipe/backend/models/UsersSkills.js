//backend/models/UserSkills.js
module.exports = (sequelize, DataTypes) => {
    const UserSkills = sequelize.define("UserSkills", {
      userId: {
        type: DataTypes.INTEGER,
        references: {
          model: 'Users',
          key: 'id',
        }
      },
      skillId: {
        type: DataTypes.INTEGER,
        references: {
          model: 'Skills',
          key: 'id',
        }
      }
    });
  
    return UserSkills;
  };
  