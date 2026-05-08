const { login, refreshAccessToken, logout } = require('../services/authService');

const postAuthentication = async (req, res, next) => {
  try {
    const { accessToken, refreshToken } = await login(req.body);
    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: { accessToken, refreshToken },
    });
  } catch (err) { next(err); }
};

const putAuthentication = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const { accessToken } = await refreshAccessToken(refreshToken);
    res.json({ status: 'success', message: 'Access token refreshed', data: { accessToken } });
  } catch (err) { next(err); }
};

const deleteAuthentication = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await logout(refreshToken);
    res.json({ status: 'success', message: 'Logout successful' });
  } catch (err) { next(err); }
};

module.exports = { postAuthentication, putAuthentication, deleteAuthentication };
