//middleware/authMiddleware.js
require('dotenv').config();
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;   

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  console.log("Authorization header:", authHeader); 

  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    console.log("No token provided"); 
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.error("JWT verify error:", err); 
      return res.status(403).json({ error: 'Invalid or expired token.' });
    }

    console.log("Decoded user from token:", user); 
    req.user = user;
    next();
  });
}
module.exports = authenticateToken;