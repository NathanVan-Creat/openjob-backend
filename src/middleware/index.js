const authenticate = require('../middlewares/authMiddleware');
const errorHandler = require('../middlewares/errorHandler');
const validate = require('../middlewares/validateMiddleware');
const createError = require('../utils/createError');

const notFound = (req, res) => {
  res.status(404).json({
    status: 'fail',
    message: `Route ${req.method} ${req.path} not found`,
  });
};

module.exports = { authenticate, errorHandler, notFound, createError, validate };
