const jwt = require('jsonwebtoken');

const auth = function (req, res, next) {
  const token = req.header('x-auth-token');

  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Decoded token contains user ID and Role
    next();
  } catch (err) {
    console.error('Token verification error:', err.message);
    res.status(401).json({ msg: 'Token is not valid', error: err.message });
  }
};

const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }

    // Dynamic check: Does the user's role exist in the allowedRoles array?
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        msg: `Access denied. Role '${req.user.role}' does not have permission.` 
      });
    }

    next();
  };
};

module.exports = auth;
module.exports.checkRole = checkRole;