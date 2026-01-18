const HttpError = require('../utils/HttpError');

const authenticate = (req, res, next) => {
  // Check if session exists and userId is set
  if (req.session && req.session.user.userId) {
    return next();
  }
  return next(new HttpError('You are not logged in! Please log in to get access.', 401));
};

module.exports = authenticate;
