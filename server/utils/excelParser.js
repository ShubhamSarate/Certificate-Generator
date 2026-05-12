const xlsx = require('xlsx');

const validateCertificateRow = (row) => {
  const errors = [];

  if (!row['Certificate ID']) {
    errors.push('Certificate ID is missing');
  }
  if (!row['Student Name']) {
    errors.push('Student Name is missing');
  }
  if (!row['Email']) {
    errors.push('Email is missing');
  } else if (!isValidEmail(row['Email'])) {
    errors.push('Invalid email format');
  }
  if (!row['Domain']) {
    errors.push('Domain is missing');
  }
  if (!row['Start Date']) {
    errors.push('Start Date is missing');
  } else if (!isValidDate(row['Start Date'])) {
    errors.push('Invalid Start Date format');
  }
  if (!row['End Date']) {
    errors.push('End Date is missing');
  } else if (!isValidDate(row['End Date'])) {
    errors.push('Invalid End Date format');
  }

  return errors;
};

const isValidEmail = (email) => {
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

const parseExcelFile = (filePath) => {
  try {
    const workbook = xlsx.readFile(filePath, { cellDates: true });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(worksheet);

    // Convert Excel date numbers to proper dates
    const processedData = data.map(row => {
      const newRow = { ...row };
      
      // Handle Start Date
      if (newRow['Start Date']) {
        if (typeof newRow['Start Date'] === 'number') {
          // Excel serial date to JavaScript date
          const excelDate = new Date((newRow['Start Date'] - 25569) * 86400 * 1000);
          newRow['Start Date'] = excelDate.toISOString().split('T')[0];
        }
      }
      
      // Handle End Date
      if (newRow['End Date']) {
        if (typeof newRow['End Date'] === 'number') {
          // Excel serial date to JavaScript date
          const excelDate = new Date((newRow['End Date'] - 25569) * 86400 * 1000);
          newRow['End Date'] = excelDate.toISOString().split('T')[0];
        }
      }
      
      return newRow;
    });

    return processedData;
  } catch (error) {
    throw new Error(`Failed to parse Excel file: ${error.message}`);
  }
};

module.exports = {
  parseExcelFile,
  validateCertificateRow,
  isValidEmail,
  isValidDate,
};
