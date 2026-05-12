const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const generateCertificatePDF = (certificate, outputPath) => {
  return new Promise((resolve, reject) => {
    try {
      // Ensure directory exists
      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
      });

      const writeStream = fs.createWriteStream(outputPath);

      // Handle errors properly
      writeStream.on('error', (err) => reject(err));
      doc.on('error', (err) => reject(err));

      doc.pipe(writeStream);

      // ===== BORDER =====
      doc
        .rect(30, 30, doc.page.width - 60, doc.page.height - 60)
        .stroke();

      // ===== TITLE =====
      doc
        .fontSize(30)
        .font('Helvetica-Bold')
        .text('Certificate of Internship', 0, 80, {
          align: 'center',
        });

      // Line
      doc
        .moveTo(100, 130)
        .lineTo(doc.page.width - 100, 130)
        .stroke();

      // Intro text
      doc
        .fontSize(14)
        .font('Helvetica')
        .text('This is to certify that', 0, 160, {
          align: 'center',
        });

      // Student name
      doc
        .fontSize(22)
        .font('Helvetica-Bold')
        .text(certificate.studentName.toUpperCase(), 0, 200, {
          align: 'center',
        });

      // Message
      doc
        .fontSize(14)
        .font('Helvetica')
        .text('has successfully completed an internship in', 0, 250, {
          align: 'center',
        });

      // Domain
      doc
        .fontSize(18)
        .font('Helvetica-Bold')
        .text(certificate.domain, 0, 290, {
          align: 'center',
        });

      const startDate = new Date(certificate.startDate).toLocaleDateString();
      const endDate = new Date(certificate.endDate).toLocaleDateString();

      // Duration
      doc
        .fontSize(12)
        .font('Helvetica')
        .text(`From ${startDate} to ${endDate}`, 0, 340, {
          align: 'center',
        });

      // Certificate ID
      doc
        .fontSize(11)
        .text(`Certificate ID: ${certificate.certificateId}`, 0, 400, {
          align: 'center',
        });

      // Issue date
      doc.text(
        `Issue Date: ${new Date(certificate.issueDate).toLocaleDateString()}`,
        0,
        425,
        {
          align: 'center',
        }
      );

      // Signatures
      doc.fontSize(10);

      doc.text('___________________', 80, 520);
      doc.text('Director', 80, 540, { align: 'center', width: 120 });

      doc.text(
        '___________________',
        doc.page.width - 200,
        520
      );
      doc.text('Authorized Signatory', doc.page.width - 200, 540, {
        align: 'center',
        width: 120,
      });

      // Finish PDF
      doc.end();

      writeStream.on('finish', () => {
        resolve(outputPath);
      });

      writeStream.on('error', (err) => reject(err));
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generateCertificatePDF };