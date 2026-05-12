# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

## Endpoints

### Auth Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student", // or "admin"
  "certificateId": "CERT001" // optional for students
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGci...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGci...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

#### Get Profile
```
GET /auth/profile
Authorization: Bearer {token}

Response:
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    "createdAt": "2024-01-01T...",
    "updatedAt": "2024-01-01T..."
  }
}
```

### Certificate Endpoints

#### Search Certificate
```
GET /certificates/search?certificateId=CERT001

Response:
{
  "success": true,
  "certificate": {
    "_id": "...",
    "certificateId": "CERT001",
    "studentName": "John Doe",
    "email": "john@example.com",
    "domain": "Web Development",
    "startDate": "2024-01-15T00:00:00Z",
    "endDate": "2024-03-31T00:00:00Z",
    "issueDate": "2024-01-15T00:00:00Z",
    "status": "active",
    "downloadCount": 2,
    "downloadedAt": "2024-01-20T12:30:00Z"
  }
}
```

#### Download Certificate
```
GET /certificates/download/:certificateId

Response: PDF file download
```

#### Get All Certificates (Admin Only)
```
GET /certificates/all?page=1&limit=10
Authorization: Bearer {admin_token}

Response:
{
  "success": true,
  "totalRecords": 50,
  "totalPages": 5,
  "currentPage": 1,
  "certificates": [...]
}
```

#### Revoke Certificate (Admin Only)
```
PATCH /certificates/revoke/:certificateId
Authorization: Bearer {admin_token}

Response:
{
  "success": true,
  "message": "Certificate revoked successfully",
  "certificate": {
    "certificateId": "CERT001",
    "status": "revoked",
    ...
  }
}
```

### Upload Endpoints

#### Upload Certificates (Admin Only)
```
POST /uploads/upload
Content-Type: multipart/form-data
Authorization: Bearer {admin_token}

Form Data:
- file: [Excel file]

Response:
{
  "success": true,
  "message": "File processed successfully",
  "uploadLog": {
    "_id": "...",
    "fileName": "certificates.xlsx",
    "totalRecords": 10,
    "successCount": 9,
    "failureCount": 1,
    "status": "completed",
    "errors": [
      {
        "row": 5,
        "message": "Invalid email format"
      }
    ]
  }
}
```

#### Get Upload History (Admin Only)
```
GET /uploads/history?page=1&limit=10
Authorization: Bearer {admin_token}

Response:
{
  "success": true,
  "totalRecords": 25,
  "totalPages": 3,
  "currentPage": 1,
  "logs": [...]
}
```

#### Get Upload Details (Admin Only)
```
GET /uploads/details/:uploadId
Authorization: Bearer {admin_token}

Response:
{
  "success": true,
  "log": {
    "_id": "...",
    "fileName": "certificates.xlsx",
    "uploadedBy": {
      "_id": "...",
      "name": "Admin User",
      "email": "admin@example.com"
    },
    "totalRecords": 10,
    "successCount": 9,
    "failureCount": 1,
    "status": "completed",
    "errors": [...]
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admin role required."
}
```

### 404 Not Found
```json
{
  "message": "Certificate not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal Server Error"
}
```

## Status Codes

- `200 OK` - Successful request
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request parameters
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Rate Limiting

Currently not implemented. Consider adding for production.

## Version

API Version: 1.0.0
