const Certificate = require('../models/Certificate');
const UploadLog = require('../models/UploadLog');
const { parseExcelFile, validateCertificateRow } = require('../utils/excelParser');
const fs = require('fs');

exports.uploadCertificates = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const filePath = req.file.path;

    // Create upload log
    let uploadLog = new UploadLog({
      fileName: req.file.originalname,
      uploadedBy: req.user.id,
      status: 'processing',
    });

    try {
      // Parse Excel file
      const data = parseExcelFile(filePath);

      uploadLog.totalRecords = data.length;
      let successCount = 0;
      let failureCount = 0;
      const errors = [];

      // Process each row
      for (let i = 0; i < data.length; i++) {
        const row = data[i];

        // Validate row
        const validationErrors = validateCertificateRow(row);

        if (validationErrors.length > 0) {
          failureCount++;
          errors.push({
            row: i + 2, // Excel rows start from 2 (1 is header)
            message: validationErrors.join(', '),
          });
          continue;
        }

        try {
          // Check if certificate already exists
          const existingCert = await Certificate.findOne({
            certificateId: row['Certificate ID'],
          });

          if (!existingCert) {
            // Parse dates consistently - treat as UTC
            const parseDate = (dateString) => {
              const date = new Date(dateString);
              // Adjust for timezone offset to get consistent dates
              const utcDate = new Date(date.getTime() + date.getTimezoneOffset() * 60000);
              return utcDate;
            };

            await Certificate.create({
              certificateId: row['Certificate ID'],
              studentName: row['Student Name'],
              email: row['Email'],
              domain: row['Domain'],
              startDate: parseDate(row['Start Date']),
              endDate: parseDate(row['End Date']),
            });
            successCount++;
          } else {
            failureCount++;
            errors.push({
              row: i + 2,
              message: 'Certificate ID already exists',
            });
          }
        } catch (error) {
          failureCount++;
          errors.push({
            row: i + 2,
            message: error.message,
          });
        }
      }

      uploadLog.successCount = successCount;
      uploadLog.failureCount = failureCount;
      uploadLog.errors = errors;
      uploadLog.status = 'completed';
      await uploadLog.save();

      // Delete uploaded file
      fs.unlinkSync(filePath);

      res.status(200).json({
        success: true,
        message: 'File processed successfully',
        uploadLog,
      });
    } catch (error) {
      uploadLog.status = 'failed';
      uploadLog.errors = [{ row: 0, message: error.message }];
      await uploadLog.save();

      // Delete uploaded file
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      res.status(400).json({
        success: false,
        message: error.message,
        uploadLog,
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUploadHistory = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;

    const logs = await UploadLog.find()
      .populate('uploadedBy', 'name email')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await UploadLog.countDocuments();

    res.status(200).json({
      success: true,
      totalRecords: total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      logs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUploadDetails = async (req, res) => {
  try {
    const { uploadId } = req.params;

    const log = await UploadLog.findById(uploadId).populate('uploadedBy', 'name email');

    if (!log) {
      return res.status(404).json({ message: 'Upload log not found' });
    }

    res.status(200).json({
      success: true,
      log,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
