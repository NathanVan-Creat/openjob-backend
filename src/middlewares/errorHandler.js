const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);

  if (err.name === 'ValidationError' || err.isJoi) {
    return res.status(400).json({ status: 'failed', message: err.message });
  }

  if (err.status) {
    return res.status(err.status).json({ status: 'failed', message: err.message });
  }

  if (err.code === '23505') {
    const detail = err.detail || '';
    let field = 'entry';
    if (detail.includes('username')) field = 'username';
    else if (detail.includes('email')) field = 'email';
    else if (detail.includes('name')) field = 'name';
    return res.status(409).json({
      status: 'failed',
      message: `Conflict: ${field} already exists`,
    });
  }

  if (err.code === '23503') {
    return res.status(400).json({ status: 'failed', message: 'Referenced resource does not exist' });
  }

  if (err.code === '23502') {
    return res.status(400).json({ status: 'failed', message: `Missing required field: ${err.column}` });
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ status: 'failed', message: 'File too large. Maximum size is 5MB' });
  }

  return res.status(500).json({ status: 'error', message: 'Internal server error' });
};

module.exports = errorHandler;