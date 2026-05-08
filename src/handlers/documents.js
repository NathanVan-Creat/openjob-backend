const svc = require('../services/documentsService');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'image/jpeg', 'image/png'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Invalid file type'));
  },
});

const postDocument = [
  upload.single('document'),
  async (req, res, next) => {
    try {
      if (!req.file) return res.status(400).json({ status: 'fail', message: 'No file uploaded' });
      const document = await svc.uploadDocument(req.file, req.user.id);
      res.status(201).json({ status: 'success', message: 'Document uploaded', data: { document } });
    } catch (err) { next(err); }
  },
];

const getDocuments = async (req, res, next) => {
  try {
    const documents = await svc.getAllDocuments();
    res.json({ status: 'success', data: { documents } });
  } catch (err) { next(err); }
};

const getDocument = async (req, res, next) => {
  try {
    const document = await svc.getDocumentById(req.params.id);
    res.json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
};

const deleteDocument = async (req, res, next) => {
  try {
    await svc.deleteDocument(req.params.id, req.user.id);
    res.json({ status: 'success', message: 'Document deleted' });
  } catch (err) { next(err); }
};

module.exports = { postDocument, getDocuments, getDocument, deleteDocument };
