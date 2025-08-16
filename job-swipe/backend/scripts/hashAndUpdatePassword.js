// scripts/hashAndUpdatePassword.js
const bcrypt = require('bcrypt');
const User = require('../models/User'); // Adjust path to your model
const sequelize = require('../db'); // Your Sequelize instance

async function hashAndUpdatePassword(email, plainPassword) {
  try {
    await sequelize.authenticate();

    const user = await User.findOne({ where: { email } });

    if (!user) {
      console.log('User not found');
      return;
    }

    const hashed = await bcrypt.hash(plainPassword, 10);

    user.password = hashed;
    await user.save();

    console.log(`Password for ${email} updated successfully.`);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await sequelize.close();
  }
}

// Replace with your user's info
hashAndUpdatePassword('bradbit@jobswipe.com', 'bradbit');
