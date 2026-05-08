const { getUserById } = require('../services/usersService');
const { getApplicationsByUser } = require('../services/applicationsService');
const { getAllBookmarksForUser } = require('../services/bookmarksService');

const getProfile = async (req, res, next) => {
  try {
    const user = await getUserById(req.user.id);
    res.json({ status: 'success', data: { 
      id: user.id,
      name: user.fullname,
      email: user.email,
      role: user.role,
    }});
  } catch (err) { next(err); }
};

const getProfileApplications = async (req, res, next) => {
  try {
    const applications = await getApplicationsByUser(req.user.id);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getProfileBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await getAllBookmarksForUser(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
};

module.exports = { getProfile, getProfileApplications, getProfileBookmarks };