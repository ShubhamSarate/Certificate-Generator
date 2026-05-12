# Certificate Verification System - Example Excel Template

## Column Structure

Your Excel file must contain the following columns in this exact order:

1. **Certificate ID** - Unique identifier for each certificate (e.g., CERT001, CERT002)
2. **Student Name** - Full name of the student (e.g., John Doe)
3. **Email** - Student's email address (e.g., john@example.com)
4. **Domain** - Internship domain/field (e.g., Web Development, Data Science)
5. **Start Date** - Internship start date (YYYY-MM-DD format)
6. **End Date** - Internship end date (YYYY-MM-DD format)

## Example Data

| Certificate ID | Student Name | Email | Domain | Start Date | End Date |
|---|---|---|---|---|---|
| CERT001 | Shubham Sarate | shubham@example.com | Web Development | 2024-01-15 | 2024-03-31 |
| CERT002 | Naruto Uzumaki | naruto@example.com | Data Science | 2024-02-01 | 2024-04-30 |
| CERT003 | Itachi Uchiha | itachi@example.com | Mobile Development | 2024-01-20 | 2024-04-15 |
| CERT004 | Minato Namikaze | minato@example.com | UI/UX Design | 2024-02-10 | 2024-05-10 |

## Important Notes

- All columns are required
- Certificate ID must be unique
- Email must be in valid format
- Dates must be in YYYY-MM-DD format
- Student names should not be empty
- Domain field is mandatory
- Maximum file size: 5MB (adjustable in backend)

## Validation Rules

The system will validate:
- All required fields are present
- Email format is valid
- Dates are valid and in correct format
- Certificate ID is unique (no duplicates with existing records)
- No empty cells in required columns

## Upload Process

1. Prepare your Excel file following the template above
2. Login as Admin
3. Navigate to "Upload Certificates"
4. Select the Excel file
5. Click Upload
6. Review the upload report
7. Successful records will be added to the system
8. Failed records will be listed with error messages

## Error Handling

If your upload fails:
- Check the error report for specific row issues
- Correct the invalid data
- Re-upload the corrected file
- Successfully uploaded records are not duplicated on retry
