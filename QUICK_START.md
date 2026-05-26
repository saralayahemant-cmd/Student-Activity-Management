# QUICK START GUIDE

## One-Time Setup (5 minutes)

### 1. MongoDB Setup

**Option A: Local MongoDB**

```bash
# macOS (using Homebrew)
brew install mongodb-community
brew services start mongodb-community

# Windows (using Chocolatey)
choco install mongodb

# Or use MongoDB Docker
docker run -p 27017:27017 --name mongodb -d mongo:latest
```

**Option B: MongoDB Atlas Cloud**

1. Create account at [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. Create cluster
3. Add user credentials
4. Get connection string
5. Update `backend/.env` with connection string

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your settings
# Ensure MONGODB_URI is correct

# Seed database with sample data
npm run seed

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup (New Terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Verify REACT_APP_API_URL=http://localhost:5000/api

# Start frontend server
npm run dev
```

Frontend will run on `http://localhost:3000`

## ✅ Verify Everything Works

1. **Open browser**: http://localhost:3000
2. **Login with demo credentials**:
   - Email: `admin@stuact.com`
   - Password: `123456`
3. **Navigate around**:
   - Dashboard
   - Events
   - Leaderboard
   - Mood Check-in
   - Teams

## 🗄️ Database Structure

After seeding, you'll have:

- ✅ 1 Admin user
- ✅ 2 Organizer users
- ✅ 20 Student users
- ✅ 15 Sample events
- ✅ 5 Teams
- ✅ 4 Badges
- ✅ 2 Resources (rooms/equipment)
- ✅ Sample bookings, moods, feed events

## 📝 API Testing

### Using Postman

1. **Import API**:
   - Create new collection
   - Add `POST http://localhost:5000/api/auth/login`
   - Body (raw JSON):

   ```json
   {
     "email": "admin@stuact.com",
     "password": "123456"
   }
   ```

   - Send and copy the token

2. **Use token**:
   - Set header: `Authorization: Bearer <token>`
   - Now access protected endpoints

### Key Endpoints to Test

```
POST   http://localhost:5000/api/auth/login
GET    http://localhost:5000/api/events
GET    http://localhost:5000/api/leaderboard
GET    http://localhost:5000/api/teams
```

## 🔧 Development Workflow

### Backend Development

```bash
# Terminal 1: MongoDB
mongod

# Terminal 2: Backend
cd backend
npm run dev  # Auto-reload with nodemon
```

### Frontend Development

```bash
# Terminal 3: Frontend
cd frontend
npm run dev  # Auto-reload with Vite
```

### Making Changes

1. **Backend Changes**:
   - Edit controller/service files
   - Server auto-reloads
   - Test with Postman

2. **Frontend Changes**:
   - Edit React components
   - Browser auto-updates
   - See changes instantly

## 📦 Build & Deploy

### Build Backend

```bash
cd backend
npm start
```

### Build Frontend

```bash
cd frontend
npm run build
# Creates optimized 'dist' folder
```

## 🚨 Common Issues

### Issue: "Cannot connect to MongoDB"

**Solution**:

- Check MongoDB is running: `mongosh`
- Verify MONGODB_URI in `.env`
- Check MongoDB service status

### Issue: "API connection refused"

**Solution**:

- Verify backend running on port 5000
- Check REACT_APP_API_URL in frontend `.env`
- No CORS errors should appear in console

### Issue: "Authentication failed"

**Solution**:

- Reseed database: `npm run seed` in backend
- Use demo credentials provided
- Check JWT_SECRET in backend `.env`

### Issue: "Port already in use"

**Solution**:

```bash
# Kill process on port 5000 (backend)
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

## 📚 Project Files Reference

### Backend Important Files

| File            | Purpose                  |
| --------------- | ------------------------ |
| `server.js`     | Main Express application |
| `controllers/*` | API logic                |
| `models/*`      | Database schemas         |
| `routes/*`      | API endpoints            |
| `middleware/*`  | Auth, error handling     |
| `seed/index.js` | Sample data generation   |

### Frontend Important Files

| File                   | Purpose               |
| ---------------------- | --------------------- |
| `src/App.jsx`          | Main app with routing |
| `src/pages/*`          | Page components       |
| `src/services/`        | API integration       |
| `src/context/store.js` | State management      |
| `src/layouts/`         | UI layouts            |

## 🎯 Next Steps

1. **Explore the code**: Read through models, controllers, and components
2. **Customize**: Add your branding, colors, features
3. **Test thoroughly**: Try all features with different roles
4. **Deploy**: Follow deployment guide below

## 🚀 Production Deployment

### Deploy Backend (Heroku)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set MongoDB URI
heroku config:set MONGODB_URI=<your-mongodb-uri>

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy Frontend (Vercel)

```bash
# Build
npm run build

# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Environment Variables for Production

**Backend (.env)**:

```
NODE_ENV=production
PORT=5000
MONGODB_URI=<production-mongodb-uri>
JWT_SECRET=<strong-random-secret>
JWT_EXPIRE=7d
CORS_ORIGIN=https://your-frontend-domain.com
```

**Frontend (.env)**:

```
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## 📞 Support

If you need help:

1. Check individual README files in frontend/ and backend/
2. Review error messages in console
3. Check network tab in browser DevTools
4. Review server logs: `npm run dev` or `heroku logs --tail`

## 🎓 Learning Points

- Express.js REST API development
- MongoDB schema design with Mongoose
- React hooks and state management
- JWT authentication
- Tailwind CSS styling
- Responsive design
- API integration with axios
- Error handling in both frontend and backend
- Database seeding for development

---

**You're all set!** Start the servers and enjoy building with StuAct. 🚀
