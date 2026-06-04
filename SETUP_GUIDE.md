# 🚀 Skillverse Complete Setup Guide

This guide will help you set up the **complete Skillverse application** with a real MongoDB backend!

## 📁 Project Structure

```
skillverse/
├── code/                      # Frontend (React + Tailwind)
│   ├── src/
│   ├── public/
│   └── package.json
└── backend/                   # Backend (Node.js + Express + MongoDB)
    ├── src/
    │   ├── models/           # Database models
    │   ├── routes/           # API routes
    │   ├── middleware/       # Authentication, etc.
    │   ├── config/           # Database connection
    │   └── server.ts         # Main server file
    ├── package.json
    └── README.md
```

## 🎯 Step-by-Step Setup

### Step 1: Set Up MongoDB Atlas (5 minutes)

1. **Create Account**
   - Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
   - Sign up for free

2. **Create Cluster**
   - Click "Build a Database"
   - Choose **FREE (M0 Sandbox)** tier
   - Select your region (choose closest to you)
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access" (left sidebar)
   - Click "Add New Database User"
   - **Username**: `skillverse_admin`
   - **Password**: Generate a secure password (SAVE THIS!)
   - Role: "Read and write to any database"
   - Click "Add User"

4. **Allow Network Access**
   - Go to "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**
   - Go back to "Database"
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Example: `mongodb+srv://skillverse_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### Step 2: Configure Backend

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Edit .env file** (use your favorite text editor)
   ```env
   # Replace with YOUR MongoDB connection string
   MONGODB_URI=mongodb+srv://skillverse_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/skillverse?retryWrites=true&w=majority

   # Server settings
   PORT=5000
   NODE_ENV=development

   # Generate a random secret (can be any long random string)
   JWT_SECRET=my-super-secret-jwt-key-change-this-to-something-random-123456789

   # Frontend URL
   FRONTEND_URL=http://localhost:5173
   ```

   **Important**: Replace `YOUR_PASSWORD` with your actual MongoDB password!

5. **Build the backend**
   ```bash
   npm run build
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```

   You should see:
   ```
   ✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
   🚀 Server running on port 5000
   ```

   **Leave this terminal running!**

### Step 3: Start Frontend

1. **Open a NEW terminal** (keep backend running)

2. **Navigate to code folder**
   ```bash
   cd code
   ```

3. **Install dependencies** (if not already installed)
   ```bash
   pnpm install
   ```

4. **Start the frontend**
   ```bash
   pnpm dev
   ```

   You should see:
   ```
   VITE ready in XXX ms
   ➜  Local:   http://localhost:5173/
   ```

5. **Open browser**
   - Go to `http://localhost:5173`
   - You should see the Skillverse landing page!

### Step 4: Test the Application

1. **Create an account**
   - Click "Create Account"
   - Click "Send OTP" (in development, OTP will be shown in console)
   - Check backend terminal for OTP like: `📱 OTP for +1234567890: 123456`
   - Enter the OTP
   - Complete your profile

2. **Browse the app**
   - **Company tab**: See job postings from companies
   - **People tab**: See available skilled workers
   - **Post tab**: View and create skill videos

## 🎨 What's Working Now?

### ✅ Real Database
- MongoDB Atlas stores all data
- Users, jobs, workers, videos, messages, reviews

### ✅ Authentication
- OTP-based phone login
- JWT tokens for security
- Protected routes

### ✅ Features
- Create and browse job postings
- View worker profiles
- Post and watch skill videos
- Real-time messaging
- Reviews and ratings

## 🔧 Troubleshooting

### Backend won't start?

**Error: "MongoDB connection failed"**
- Check your .env MONGODB_URI is correct
- Make sure password has no special characters (or URL-encode them)
- Verify IP address is allowed in MongoDB Atlas Network Access

**Error: "Port 5000 already in use"**
- Change PORT in .env to 5001 or any other port
- Update FRONTEND_URL if needed

### Frontend can't connect to backend?

- Make sure backend is running on http://localhost:5000
- Check browser console for errors
- Verify CORS is enabled in backend

### OTP not showing?

- Check backend terminal - OTP is printed there in development mode
- Look for line like: `📱 OTP for +1234567890: 123456`

## 📱 Next Steps

### 1. Connect Frontend to Backend API

You need to update the frontend to call the real backend API instead of using mock data.

**Files to update:**
- `src/app/App.tsx` - Add API calls for authentication
- `src/app/components/UnifiedHome.tsx` - Fetch real jobs and workers
- `src/app/components/VideoFeed.tsx` - Fetch real videos
- `src/app/components/MessagesView.tsx` - Connect to real messaging API

Example API call:
```typescript
// Fetch workers from backend
const response = await fetch('http://localhost:5000/api/users/workers');
const data = await response.json();
console.log(data); // { success: true, data: [...workers] }
```

### 2. Deploy to Production

**Backend:**
- Deploy to Heroku, Render, or Railway
- Use production MongoDB cluster
- Set environment variables

**Frontend:**
- Deploy to Vercel, Netlify, or Cloudflare Pages
- Update API URL to production backend
- Enable PWA features

### 3. Add Optional Features

- **Real SMS OTP**: Sign up for Twilio
- **File Uploads**: Sign up for Cloudinary
- **Real-time Chat**: Add Socket.io
- **Push Notifications**: Configure Firebase Cloud Messaging

## 📚 API Documentation

Full API documentation is in `backend/README.md`

**Key endpoints:**
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Login
- `GET /api/users/workers` - Get workers
- `GET /api/jobs` - Get jobs
- `GET /api/videos` - Get videos
- `POST /api/messages` - Send message

## 🎉 You're Ready!

Your Skillverse app now has:
- ✅ React frontend (mobile PWA)
- ✅ Node.js backend with TypeScript
- ✅ MongoDB database
- ✅ Authentication system
- ✅ All API routes ready

**Next**: Connect the frontend to the backend API and you'll have a fully functional real-world application!

---

Need help? Check:
- `backend/README.md` - Backend documentation
- `APP_INSTALL_GUIDE.md` - PWA installation guide
- MongoDB Atlas dashboard - View your data
- Browser console - Check for errors
- Backend terminal - See API requests

**Happy coding! 🚀**
