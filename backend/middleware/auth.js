const jwt = require('jsonwebtoken');

const auth = function (req, res, next) {
  let token = req.header('x-auth-token');

  // Check for Authorization: Bearer <token>
  const authHeader = req.header('Authorization');
  if (!token && authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.user) {
      req.user = decoded.user;
    } else {
      req.user = decoded;
    }
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ msg: 'User not authenticated' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        msg: `Access denied. Role '${req.user.role}' does not have permission.`
      });
    }

    next();
  };
};

module.exports = auth;
module.exports.authorize = checkRole;