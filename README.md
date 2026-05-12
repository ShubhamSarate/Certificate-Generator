# Certificate Verification System

A comprehensive MERN stack web application designed to streamline the process of issuing and verifying internship certificates.

## Features

- **User Authentication**: Secure JWT-based authentication for admin and student accounts
- **Bulk Certificate Upload**: Admins can upload student data via Excel files
- **Certificate Search**: Students can search for their certificates using certificate ID
- **PDF Download**: Students can download certificates in printable PDF format
- **Certificate Management**: Admins can manage, view, and revoke certificates
- **Data Validation**: Comprehensive validation during data import
- **Upload History**: Track and manage all certificate uploads

## Tech Stack

- **Frontend**: React.js, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **File Handling**: Multer, XLSX, PDFKit

## Project Structure

```
Certificate/
├── server/                    # Backend (Node.js + Express)
│   ├── models/               # MongoDB schemas
│   ├── controllers/          # Business logic
│   ├── routes/               # API routes
│   ├── middleware/           # Authentication & error handling
│   ├── utils/                # Helper functions
│   ├── config/               # Database configuration
│   ├── server.js             # Main server file
│   ├── package.json
│   └── .env
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── styles/           # CSS files
│   │   ├── utils/            # Helper functions
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   MONGODB_URI=mongodb://localhost:27017/certificate-system
   JWT_SECRET=your_jwt_secret_key_change_in_production
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Certificates
- `GET /api/certificates/search` - Search certificate by ID
- `GET /api/certificates/download/:certificateId` - Download certificate PDF
- `GET /api/certificates/all` - Get all certificates (admin only)
- `PATCH /api/certificates/revoke/:certificateId` - Revoke certificate (admin only)

### Upload
- `POST /api/uploads/upload` - Upload Excel file (admin only)
- `GET /api/uploads/history` - Get upload history (admin only)
- `GET /api/uploads/details/:uploadId` - Get upload details (admin only)

## Excel File Format

The Excel file for bulk upload should have the following columns:
- Certificate ID (required)
- Student Name (required)
- Email (required)
- Domain (required)
- Start Date (required)
- End Date (required)

Example:
| Certificate ID | Student Name | Email | Domain | Start Date | End Date |
|---|---|---|---|---|---|
| CERT001 | John Doe | john@example.com | Web Development | 2024-01-01 | 2024-03-31 |

## User Roles

### Admin
- Upload certificates in bulk via Excel
- Manage all certificates
- View upload history and details
- Revoke certificates

### Student
- Register and login
- Search for their certificate using certificate ID
- View certificate details
- Download certificate in PDF format

## Security Features

- **Password Encryption**: Bcryptjs for secure password hashing
- **JWT Authentication**: Secure token-based authentication
- **Authorization Checks**: Role-based access control
- **Data Validation**: Input validation for all forms
- **Error Handling**: Comprehensive error handling and messages

## Running the Application

1. Ensure MongoDB is running on your system
2. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```
3. In another terminal, start the frontend:
   ```bash
   cd client
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

## Default Credentials (for testing)

You need to create an admin account first through the registration page.

## Future Enhancements

- Email notifications for certificate downloads
- Advanced reporting and analytics
- Certificate template customization
- Multi-language support
- Mobile app version
- Integration with email systems

## License

MIT License

## Support

For any issues or questions, please contact the development team.
