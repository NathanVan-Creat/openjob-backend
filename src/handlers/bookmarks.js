const svc = require('../services/bookmarksService');

const postBookmark = async (req, res, next) => {
  try {
    const bookmark = await svc.createBookmark(req.params.jobId, req.user.id);
    res.status(201).json({ status: 'success', message: 'Bookmark created', data: { 
      id: bookmark.id,
      user_id: bookmark.user_id,
      job_id: bookmark.job_id,
    }});
  } catch (err) { next(err); }
};

const getBookmark = async (req, res, next) => {
  try {
    const bookmark = await svc.getBookmarkById(req.params.id, req.params.jobId);
    res.json({ status: 'success', data: { 
      id: bookmark.id,
      user_id: bookmark.user_id,
      job_id: bookmark.job_id,
    }});
  } catch (err) { next(err); }
};

const deleteBookmark = async (req, res, next) => {
  try {
    await svc.deleteBookmarkByUserAndJob(req.params.jobId, req.user.id);
    res.json({ status: 'success', message: 'Bookmark deleted' });
  } catch (err) { next(err); }
};

const getAllBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await svc.getAllBookmarksForUser(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
};

module.exports = { postBookmark, getBookmark, deleteBookmark, getAllBookmarks };