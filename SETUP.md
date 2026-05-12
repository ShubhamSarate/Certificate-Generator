# Certificate Verification System - Setup Guide

This project is a complete MERN stack application for managing and verifying internship certificates.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## Quick Start

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```
MONGODB_URI=mongodb://localhost:27017/certificate-system
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

Start MongoDB:
```bash
# On Windows
mongod

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
npm start
```

The frontend will open on `http://localhost:3000`

## Available Scripts

### Server
- `npm run dev` - Run server with nodemon
- `npm start` - Run server in production mode

### Client
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests

## Testing the Application

### 1. Register as Admin
- Go to "Admin Register"
- Fill in the form with admin credentials

### 2. Upload Certificates
- Login as admin
- Go to "Upload Certificates"
- Select an Excel file with the required columns
- Click Upload

### 3. Search Certificate as Student
- Register as Student
- Go to "Search Certificate"
- Enter certificate ID
- Click Search and Download

## Project Structure

```
server/
├── models/          # Database schemas
├── controllers/     # Route handlers
├── routes/          # API endpoints
├── middleware/      # Auth & error handling
├── utils/           # PDF generation, Excel parsing
└── server.js        # Entry point

client/
├── src/
│   ├── components/  # React components
│   ├── services/    # API calls
│   ├── utils/       # Helper functions
│   ├── styles/      # CSS files
│   └── App.js       # Main component
└── public/          # Static files
```

## Environment Variables

### Server (.env)
```
MONGODB_URI=mongodb://localhost:27017/certificate-system
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check MONGODB_URI in .env file

### Port Already in Use
- Change PORT in .env file
- Or kill the process using the port

### CORS Error
- Ensure backend is running on port 5000
- Check proxy setting in client/package.json

## Security Notes

- Change JWT_SECRET in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Implement rate limiting for API
- Use secure MongoDB connection string in production

## Support & Troubleshooting

For issues:
1. Check console logs for error messages
2. Ensure all dependencies are installed
3. Verify MongoDB is running
4. Clear node_modules and reinstall if needed

## License

MIT License
