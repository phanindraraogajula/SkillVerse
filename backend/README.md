# Skillverse Backend API

Complete Node.js + Express + MongoDB backend for the Skillverse worker marketplace application.

## 🚀 Features

- **Authentication**: OTP-based login via phone number (JWT tokens)
- **User Management**: Workers, Customers, and Companies
- **Job Postings**: Create, update, delete, and search jobs
- **Video Posts**: Share skill videos with likes, comments, saves
- **Real-time Messaging**: Chat between users
- **Reviews & Ratings**: Rate workers and view reviews
- **Location-based Search**: Find workers and jobs nearby

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (free tier available)
- npm or yarn

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up MongoDB Atlas

#### Create MongoDB Atlas Account:
1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a free account
3. Choose "Build a Database" → Select "Free" (M0 Sandbox)
4. Choose your preferred cloud provider and region
5. Click "Create"

#### Configure Database Access:
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a username and password (save these!)
4. Set "Database User Privileges" to "Read and write to any database"
5. Click "Add User"

#### Configure Network Access:
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

#### Get Connection String:
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (it looks like `mongodb+srv://...`)
5. Replace `<password>` with your actual password
6. Replace `<dbname>` with `skillverse`

### 3. Create Environment File

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your values:

```env
# MongoDB Connection (REQUIRED)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillverse?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Secret (REQUIRED - use a random string)
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_EXPIRE=7d

# Twilio (OPTIONAL - for real SMS OTP)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Cloudinary (OPTIONAL - for image/video uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 4. Build TypeScript

```bash
npm run build
```

### 5. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone number
- `POST /api/auth/verify-otp` - Verify OTP and login/register
- `GET /api/auth/me` - Get current user (requires auth)

### Users
- `GET /api/users/workers` - Get all workers (with filters)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/profile` - Update profile (requires auth)

### Jobs
- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create new job (requires auth)
- `PUT /api/jobs/:id` - Update job (requires auth)
- `DELETE /api/jobs/:id` - Delete job (requires auth)

### Videos
- `GET /api/videos` - Get all video posts
- `GET /api/videos/:id` - Get video by ID
- `POST /api/videos` - Create video post (requires auth)
- `POST /api/videos/:id/like` - Like/unlike video (requires auth)
- `POST /api/videos/:id/save` - Save/unsave video (requires auth)

### Messages
- `GET /api/messages/:conversationId` - Get messages (requires auth)
- `GET /api/messages/conversations/list` - Get all conversations (requires auth)
- `POST /api/messages` - Send message (requires auth)
- `PUT /api/messages/:id/read` - Mark as read (requires auth)

### Reviews
- `GET /api/reviews/worker/:workerId` - Get worker reviews
- `POST /api/reviews` - Create review (requires auth)
- `PUT /api/reviews/:id` - Update review (requires auth)
- `DELETE /api/reviews/:id` - Delete review (requires auth)

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Flow:
1. User sends phone number → `POST /api/auth/send-otp`
2. Backend sends OTP (in development, OTP is returned in response)
3. User enters OTP → `POST /api/auth/verify-otp`
4. Backend returns JWT token
5. Include token in requests: `Authorization: Bearer <token>`

### Example:
```javascript
// Send OTP
const response = await fetch('http://localhost:5000/api/auth/send-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ phone: '+1234567890' }),
});

// Verify OTP
const loginResponse = await fetch('http://localhost:5000/api/auth/verify-otp', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phone: '+1234567890',
    otp: '123456',
    name: 'John Doe',
    userType: 'worker',
  }),
});

const { token } = await loginResponse.json();

// Use token in protected routes
const userResponse = await fetch('http://localhost:5000/api/auth/me', {
  headers: { 'Authorization': `Bearer ${token}` },
});
```

## 📝 Database Models

### User
- name, phone, email, userType (worker/customer/company)
- Worker fields: skill, hourlyRate, rating, jobsCompleted, etc.
- Company fields: companyName, companySize, industry
- Social: followers, following

### Job
- title, description, category, requiredSkill
- jobType, payType, payAmount
- location, requirements, responsibilities
- postedBy, status (Open/Closed/In Progress/Completed)

### VideoPost
- user, videoUrl, thumbnailUrl, duration
- caption, skills, type
- Engagement: likes, comments, shares, saves

### Message
- conversationId, sender, receiver
- message, isRead

### Review
- worker, customer, job
- rating (1-5), comment

## 🚀 Deployment

### Deploy to Heroku:

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create skillverse-backend

# Set environment variables
heroku config:set MONGODB_URI="your-mongodb-uri"
heroku config:set JWT_SECRET="your-jwt-secret"
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### Deploy to Render, Railway, or DigitalOcean:
1. Connect your GitHub repository
2. Set environment variables in dashboard
3. Deploy!

## 🧪 Testing the API

Use Postman, Insomnia, or curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Send OTP
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+1234567890"}'

# Get workers
curl http://localhost:5000/api/users/workers
```

## 📦 Production Checklist

- [ ] Set strong JWT_SECRET
- [ ] Configure Twilio for real SMS
- [ ] Set up Cloudinary for file uploads
- [ ] Use Redis for OTP storage
- [ ] Add proper error logging
- [ ] Set up monitoring
- [ ] Configure rate limiting
- [ ] Add input validation
- [ ] Set up CI/CD pipeline
- [ ] Configure CORS properly
- [ ] Use HTTPS

## 🛡️ Security

- JWT tokens expire in 7 days
- Passwords are hashed with bcrypt
- Rate limiting on API routes
- Helmet.js for security headers
- Input validation on all routes
- MongoDB injection protection

## 📚 Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Authentication**: JWT + OTP
- **Validation**: express-validator
- **Security**: Helmet, CORS, bcrypt
- **File Upload**: Multer + Cloudinary

## 🤝 Support

For issues or questions:
1. Check MongoDB Atlas connection
2. Verify `.env` configuration
3. Check server logs
4. Test API endpoints with Postman

---

**Made with ❤️ for Skillverse**
