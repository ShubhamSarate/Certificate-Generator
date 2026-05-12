const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const {
  searchCertificate,
  downloadCertificate,
  getAllCertificates,
  revokeCertificate,
} = require('../controllers/certificateController');

router.get('/search', searchCertificate);
router.get('/download/:certificateId', downloadCertificate);
router.get('/all', auth, adminOnly, getAllCertificates);
router.patch('/revoke/:certificateId', auth, adminOnly, revokeCertificate);

module.exports = router;
