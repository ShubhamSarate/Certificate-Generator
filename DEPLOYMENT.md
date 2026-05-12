# Deployment Guide

## Prerequisites
- Node.js 14+ installed
- MongoDB Atlas account (for cloud) or local MongoDB
- Git installed
- A deployment platform (Heroku, Vercel, AWS, Azure, etc.)

## Environment Setup

### Production Environment Variables

#### Server (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/certificate-system?retryWrites=true&w=majority
JWT_SECRET=your_very_secure_secret_key_min_32_chars
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=production
```

#### Client (.env.production)
```
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## Deployment Options

### Option 1: Deploy on Heroku

#### Backend Deployment
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name-backend

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

#### Frontend Deployment
```bash
# Build React app
npm run build

# Deploy to Vercel or Netlify
vercel --prod
# or
netlify deploy --prod --dir=build
```

### Option 2: Deploy on AWS

#### Backend (Elastic Beanstalk)
```bash
# Install EB CLI
eb init -p node.js-18 certificate-system

# Create environment
eb create production

# Deploy
eb deploy
```

#### Frontend (S3 + CloudFront)
```bash
# Build app
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### Option 3: Deploy on Docker

#### Create Dockerfile for Backend
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

#### Create docker-compose.yml
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: password

  backend:
    build: ./server
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
    environment:
      MONGODB_URI: mongodb://root:password@mongodb:27017/certificate-system?authSource=admin
      JWT_SECRET: your_secret
      NODE_ENV: production

  frontend:
    build: ./client
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

Run with: `docker-compose up`

## Database Backup & Restore

### MongoDB Atlas Backup
```bash
# Automatic backups are enabled in MongoDB Atlas
# Restore from Atlas dashboard
```

### Local MongoDB Backup
```bash
# Backup
mongodump --uri "mongodb://localhost:27017/certificate-system" --out ./backup

# Restore
mongorestore --uri "mongodb://localhost:27017/certificate-system" ./backup
```

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd server && npm install
        cd ../client && npm install
    
    - name: Run tests
      run: npm test
    
    - name: Deploy to Heroku
      env:
        HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
      run: |
        git push https://heroku:$HEROKU_API_KEY@git.heroku.com/your-app.git main
```

## Performance Optimization

1. **Enable Compression**
   ```javascript
   app.use(compression());
   ```

2. **Database Indexing**
   ```javascript
   // Add indexes to frequently queried fields
   certificateSchema.index({ certificateId: 1 });
   userSchema.index({ email: 1 });
   ```

3. **Caching**
   - Implement Redis for session management
   - Cache certificate data

4. **CDN Setup**
   - Use CloudFront or Cloudflare for static files
   - Serve assets from CDN

## Security Checklist

- [ ] Use HTTPS/SSL everywhere
- [ ] Set secure JWT secret (min 32 characters)
- [ ] Enable CORS with specific origins
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Set up firewall rules
- [ ] Regular security audits
- [ ] Implement rate limiting
- [ ] Enable CSRF protection
- [ ] Use secure cookies (httpOnly, secure)

## Monitoring & Logging

### Application Monitoring
- Set up New Relic or Datadog
- Monitor API response times
- Track error rates

### Logging
```bash
# Use winston or morgan for logging
npm install winston morgan
```

## Troubleshooting Deployment

### Common Issues

1. **MongoDB Connection Error**
   - Check connection string
   - Verify IP whitelist in MongoDB Atlas

2. **CORS Errors**
   - Add correct origin to CORS configuration
   - Check frontend URL

3. **Static Files Not Loading**
   - Ensure static folder is in build
   - Check build process

4. **Memory Issues**
   - Increase server RAM
   - Optimize database queries

## Rollback Strategy

```bash
# If deployment fails, rollback to previous version
git revert HEAD
git push

# Or use platform-specific rollback
heroku releases:rollback
```

## Maintenance

- Regular security updates
- Database optimization
- Log rotation
- Certificate renewal
- Performance monitoring
