const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { auth, adminOnly } = require('../middleware/auth');
const {
  uploadCertificates,
  getUploadHistory,
  getUploadDetails,
} = require('../controllers/uploadController');

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      file.mimetype === 'application/vnd.ms-excel'
    ) {
      cb(null, true);
    } else {
      cb(new Error('Only Excel files are allowed'));
    }
  },
});

router.post('/upload', auth, adminOnly, upload.single('file'), uploadCertificates);
router.get('/history', auth, adminOnly, getUploadHistory);
router.get('/details/:uploadId', auth, adminOnly, getUploadDetails);

module.exports = router;
