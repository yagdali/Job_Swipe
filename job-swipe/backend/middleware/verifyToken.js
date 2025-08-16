// middleware/verifyToken.js
const jwt = require('jsonwebtoken');

module.exports = function verifyToken(req, res, next) {
  console.log('🛡️  verifyToken: process.env.JWT_SECRET =', process.env.JWT_SECRET);
  const authHeader = req.headers.authorization || req.headers.Authorization;
  console.log('🛡️  verifyToken: authHeader =', authHeader);

  if (!authHeader) {
    return res.status(403).json({ error: "Access denied. No token provided." });
  }
  const [ scheme, token ] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(403).json({ error: "Invalid token format." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    console.log('🛡️  verifyToken: payload =', payload);
    next();
  } catch (err) {
    console.error('🛡️  verifyToken: jwt.verify error =', err.message);
    return res.status(401).json({ error: "Invalid token." });
  }
};
