const Certificate = require('../models/Certificate');
const { generateCertificatePDF } = require('../utils/pdfGenerator');
const path = require('path');
const fs = require('fs');

/**
 * SEARCH CERTIFICATE
 */
exports.searchCertificate = async (req, res) => {
  try {
    const { certificateId } = req.query;

    if (!certificateId) {
      return res.status(400).json({
        message: 'Certificate ID is required',
      });
    }

    const certificate = await Certificate.findOne({
      certificateId,
      status: 'active',
    });

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate not found',
      });
    }

    res.status(200).json({
      success: true,
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * DOWNLOAD CERTIFICATE (FIXED - NO CORRUPTION)
 */
exports.downloadCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findOne({
      certificateId,
      status: 'active',
    });

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate not found',
      });
    }

    // Create PDF directory
    const pdfDir = path.join(__dirname, '../pdfs');
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir, { recursive: true });
    }

    const pdfPath = path.join(pdfDir, `${certificateId}.pdf`);

    // Generate PDF if not exists
    if (!fs.existsSync(pdfPath)) {
      await generateCertificatePDF(certificate, pdfPath);
    }

    // Validate file
    const stats = fs.statSync(pdfPath);

    if (stats.size === 0) {
      return res.status(500).json({
        message: 'Generated PDF is empty or corrupted',
      });
    }

    // Update download tracking
    certificate.downloadCount += 1;
    certificate.downloadedAt = new Date();
    await certificate.save();

    // Set headers (optional but good practice)
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="Certificate_${certificateId}.pdf"`
    );

    // Stream file safely
    const fileStream = fs.createReadStream(pdfPath);

    fileStream.pipe(res);

    fileStream.on('error', (err) => {
      console.error('File stream error:', err);

      if (!res.headersSent) {
        res.status(500).json({
          message: 'Error while downloading certificate',
        });
      }
    });
  } catch (error) {
    console.error('Download error:', error);

    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * GET ALL CERTIFICATES (PAGINATION)
 */
exports.getAllCertificates = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const certificates = await Certificate.find()
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Certificate.countDocuments();

    res.status(200).json({
      success: true,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      certificates,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * REVOKE CERTIFICATE
 */
exports.revokeCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findOneAndUpdate(
      { certificateId },
      { status: 'revoked' },
      { new: true }
    );

    if (!certificate) {
      return res.status(404).json({
        message: 'Certificate not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Certificate revoked successfully',
      certificate,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};