# Quick Start Guide

## 🚀 Start the Certificate Verification System in 5 Minutes

### Step 1: Ensure MongoDB is Running
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

Verify MongoDB is running:
```bash
mongo --version
```

### Step 2: Start the Backend Server

```bash
# Open a terminal and navigate to server directory
cd server

# Install dependencies (first time only)
npm install

# Start the server in development mode
npm run dev
```

✅ Backend will be running on `http://localhost:5000`

You should see:
```
MongoDB connected successfully
Server is running on port 5000
```

### Step 3: Start the Frontend Application

```bash
# Open another terminal and navigate to client directory
cd client

# Install dependencies (first time only)
npm install

# Start the React development server
npm start
```

✅ Frontend will open automatically on `http://localhost:3000`

### Step 4: Test the Application

#### Register as Admin:
1. Click "Admin Register"
2. Fill in the form:
   - Name: Admin User
   - Email: admin@example.com
   - Password: admin123456
3. Click Register

#### Upload Test Data:
1. Click "Upload Certificates" (Admin panel)
2. Create an Excel file with columns:
   - Certificate ID: CERT001, CERT002, etc.
   - Student Name: John Doe, Jane Smith, etc.
   - Email: student emails
   - Domain: Web Development, Data Science, etc.
   - Start Date: 2024-01-15
   - End Date: 2024-03-31
3. Upload the file
4. View upload report

#### Register as Student:
1. Logout from admin
2. Click "Student Register"
3. Fill in:
   - Name: John Doe
   - Email: student@example.com
   - Password: student123
   - Certificate ID: CERT001 (matching the uploaded data)
4. Click Register

#### Search Certificate:
1. Click "Search Certificate"
2. Enter: CERT001
3. Click Search
4. Click "Download Certificate"

---

## 📁 Project Files Structure

```
Certificate/
├── server/          ← Backend (Node.js + Express)
├── client/          ← Frontend (React)
├── README.md        ← Project overview
├── SETUP.md         ← Detailed setup guide
└── ...other docs
```

---

## 🛠️ Troubleshooting

### MongoDB won't connect
```bash
# Check if MongoDB is running
# Windows: Look for mongod process
# macOS: brew services list
# Linux: sudo systemctl status mongod
```

### Port already in use
Edit `server/.env`:
```
PORT=5001  # Change to different port
```

### Dependencies not installing
```bash
# Clear npm cache
npm cache clean --force

# Try install again
npm install
```

### CORS errors
Make sure:
- Backend is on http://localhost:5000
- Frontend is on http://localhost:3000
- They are both running

---

## 📝 Test Excel File Format

Save this as `test_certificates.xlsx`:

| Certificate ID | Student Name | Email | Domain | Start Date | End Date |
|---|---|---|---|---|---|
| CERT001 | John Doe | john@example.com | Web Development | 2024-01-15 | 2024-03-31 |
| CERT002 | Jane Smith | jane@example.com | Data Science | 2024-02-01 | 2024-04-30 |

---

## 🔑 Important Credentials (for testing)

**Admin Test Account:**
- Email: admin@example.com
- Password: admin123456

**Student Test Account:**
- Email: john@example.com
- Password: student123

---

## 📊 What Each Page Does

### Home Page
- Overview of the system
- Feature highlights

### Student Pages
- **Search Certificate**: Find your certificate by ID
- **Download Certificate**: Get PDF version

### Admin Pages
- **Upload Certificates**: Upload Excel file with student data
- **Manage Certificates**: View all certificates, revoke if needed

---

## 🔐 Login/Register Flow

```
Landing Page
    ↓
Choose: Login or Register
    ↓
Login/Register with email & password
    ↓
If Admin: Upload & Manage Certificates
If Student: Search & Download Certificates
```

---

## ⏹️ Stopping the Application

Press `Ctrl + C` in both terminals to stop:
- Backend server
- Frontend development server

---

## 📚 Next Steps

After testing:
1. Read `SETUP.md` for detailed configuration
2. Review `API_DOCUMENTATION.md` for API details
3. Check `DEPLOYMENT.md` to deploy to production
4. See `PROJECT_SUMMARY.md` for complete overview

---

## ✨ Key Features Working

✅ User Authentication (Admin & Student)
✅ Bulk Certificate Upload
✅ Certificate Search
✅ PDF Download
✅ Admin Dashboard
✅ Data Validation
✅ Role-Based Access

---

## 🎯 Common Tasks

### Create Sample Data
1. Register as Admin
2. Upload sample Excel file (see format above)
3. Check upload report

### Search Your Certificate
1. Register as Student with matching Certificate ID
2. Go to Search Certificate
3. Enter your Certificate ID
4. Download the PDF

### Manage Certificates (Admin)
1. Go to Manage Certificates
2. View all uploaded certificates
3. Revoke any certificate if needed

---

## 💡 Tips

- Keep both terminal windows open while testing
- Check browser console (F12) for any errors
- Backend logs will show in server terminal
- Frontend logs will show in client terminal

---

**Congratulations! Your Certificate Verification System is running!** 🎉

For detailed setup and configuration, see SETUP.md
