# StuAct - Student Activity Management System

A comprehensive full-stack web application for managing student activities, events, teams, and engagement tracking.

**Live Demo:** [Deploy on your server]
**Documentation:** [See individual README files]

## 🚀 Features

### For Students
- ✅ User authentication with JWT
- 📊 Personalized dashboard with XP tracking
- 🎯 Browse and register for events
- 🏆 Leaderboard with ranking system
- 🎖️ Badge collection and achievements
- 👥 Teams collaboration and team chat
- 🏢 Resource booking (rooms, equipment)
- 💭 Daily mood check-in for wellbeing
- 📰 Social activity feed
- 📜 Digital certificates
- 🤖 AI-powered activity recommendations

### For Organizers
- 📅 Create and manage events
- 📊 View event registrations
- 🎖️ Manage badges and achievements
- 👥 Team management tools
- 📊 Analytics dashboard

### For Admins
- 🔐 User and role management
- 📋 System-wide analytics
- ⚙️ Platform configuration
- 📊 Resource management

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend
- **Node.js & Express** - REST API server
- **MongoDB & Mongoose** - Database and ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **CORS** - Cross-origin requests
- **Morgan** - HTTP logging
- **Express Rate Limit** - Rate limiting
- **@faker-js/faker** - Seed data generation

## 📋 Project Structure

```
stuact/
├── backend/
│   ├── controllers/        # Route handlers
│   ├── routes/            # API routes
│   ├── models/            # Mongoose schemas
│   ├── middleware/        # Auth, error handling
│   ├── services/          # Business logic
│   ├── config/            # Database config
│   ├── utils/             # Helper functions
│   ├── jobs/              # Background jobs
│   ├── seed/              # Database seeding
│   ├── server.js          # Entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── services/      # API integration
│   │   ├── hooks/         # Custom hooks
│   │   ├── context/       # State management
│   │   ├── layouts/       # Layout components
│   │   ├── utils/         # Helpers
│   │   ├── assets/        # Images, icons
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   │ .env.example
│   └── README.md
│
└── README.md (this file)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ installed
- MongoDB 4.4+ running locally or cloud instance
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your settings:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/stuact
   JWT_SECRET=your-secret-key
   ```

4. **Start MongoDB** (if local)
   ```bash
   mongod
   ```

5. **Seed database with sample data**
   ```bash
   npm run seed
   ```

6. **Start backend server**
   ```bash
   npm run dev
   ```
   
   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Open new terminal, navigate to frontend**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Verify `.env`:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start frontend dev server**
   ```bash
   npm run dev
   ```
   
   Frontend runs on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "123456",
  "role": "student",
  "department": "CSE"
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "123456"
}

Response:
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "eyJhbGc..."
  }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer <token>
```

### Events Endpoints

```
GET    /events                    # Get all events
GET    /events/:id                # Get event details
POST   /events                    # Create event (organizer)
POST   /events/:id/register       # Register for event
POST   /events/:id/cancel-registration  # Cancel registration
```

### Leaderboard Endpoints

```
GET    /leaderboard              # Get leaderboard
GET    /leaderboard/badges/me    # Get my badges
```

### Teams Endpoints

```
GET    /teams                              # Get all teams
GET    /teams/:id                          # Get team details
POST   /teams                              # Create team
POST   /teams/:id/join                     # Join team
POST   /teams/:id/approve-request/:reqId   # Approve join
POST   /teams/:id/announcements            # Add announcement
```

### Resource Booking

```
GET    /bookings/resources            # Get resources
POST   /bookings/bookings             # Create booking
GET    /bookings/bookings/me          # Get my bookings
POST   /bookings/bookings/:id/cancel  # Cancel booking
```

### Mood Tracking

```
POST   /mood                  # Check in mood (+5 XP)
GET    /mood/me              # Get mood history
GET    /mood/timeline        # Get mood timeline
```

### Activity Feed

```
GET    /feed                      # Get activity feed (infinite scroll)
POST   /feed/:id/like             # Like feed event
GET    /feed/suggested-students   # Get suggested students
```

### Certificates

```
GET    /certificates/me    # Get my certificates
GET    /certificates/:id   # Get certificate details
```

### Students

```
GET    /students/:userId/public-profile  # Get public profile
```

## 🎮 Demo Credentials

```
Admin User:
Email: admin@stuact.com
Password: 123456

Organizer:
Email: john@stuact.com
Password: 123456

Student:
Email: (created during seed)
Password: 123456
```

## 🎯 Key Features Explained

### XP & Leveling System
- Students earn XP by:
  - Registering for events: varies by event
  - Daily mood check-in: +5 XP
  - Earning badges: bonus XP
- Level calculated as: `Math.floor(xp / 100) + 1`

### Badges
- Automatic badge awarding based on achievements
- Types: Event Master, XP Legend, Team Player, Bookworm
- Visible on user profile and dashboard

### Events
- Full CRUD for event organizers
- Capacity tracking and registration limit
- Soft delete support
- Category filtering and search
- XP rewards on registration

### Teams
- Creating teams with description
- Join requests for membership
- Team lead approval system
- Team announcements
- Shared checklist

### Resource Booking
- Rooms and equipment booking
- Slot availability checking
- Overlap validation
- Maximum 2 active bookings per student
- Admin approval workflow

### Mood Check-in
- One check-in per day
- Emoji-based mood selection
- Optional journal notes
- Weekly/monthly statistics
- AI suggestions based on mood patterns

### Dashboard
- XP points with level progress
- Recent activities
- Upcoming events
- Badge collection
- Leaderboard preview
- Daily mood status

## 📊 Database Models

### User
- Personal info, role, department, XP
- Avatar, bio, interests, public profile

### Event
- Title, description, category
- Organizer, venue, date/time
- Capacity tracking, registration count
- XP reward, status, tags

### Registration
- Student-event link
- Status (registered, attended, cancelled)

### Team
- Leader, members with roles
- Join requests
- Announcements, checklist

### Resource
- Name, type, capacity, location
- Availability slots

### Booking
- Resource, student, time
- Status (pending, approved, cancelled, completed)

### Mood
- Student, emotion, note, date
- XP transaction linked

### Badge
- Name, icon, requirement, value

### StudentBadge
- Student-badge link with earned date

### FeedEvent
- Student, type, content, image
- Likes system

### Certificate
- Student, title, issue date
- Unique certificate number

### Notification
- Recipient, type, message
- Read status

### XPTransaction
- Amount, reason, reference
- Audit trail of XP changes

## 🔒 Security Features

- JWT authentication with expiration
- Password hashing with bcryptjs
- CORS protection
- Rate limiting (100 requests/15 min)
- Helmet security headers
- Input validation with Mongoose schemas
- Role-based access control (RBAC)
- Protected routes on frontend
- Secure token storage in localStorage

## 🚀 Deployment

### Backend (Heroku)

1. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

2. **Set environment variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongo_db_uri
   heroku config:set JWT_SECRET=your_secret_key
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

### Frontend (Vercel)

1. **Build**
   ```bash
   npm run build
   ```

2. **Deploy with Vercel CLI**
   ```bash
   npm install -g vercel
   vercel
   ```

Or upload `dist` folder to any static hosting (Netlify, GitHub Pages, etc.)

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify port 5000 is not in use

### Frontend API Errors
- Backend must be running on port 5000
- Check CORS origin setting
- Verify `REACT_APP_API_URL` in `.env`

### Authentication Errors
- Clear browser localStorage
- Regenerate JWT secret
- Re-seed database if needed

### Database Issues
- Check MongoDB connection
- Verify indexes are created
- Run seed script again

## 📖 Individual README Files

- [Backend README](./backend/README.md) - Detailed backend documentation
- [Frontend README](./frontend/README.md) - Detailed frontend documentation

## 🎓 Learning Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [JWT Guide](https://jwt.io/introduction)

## 💡 Future Enhancements

- [ ] Real-time notifications with Socket.io
- [ ] Video conferencing for team meetings
- [ ] Advanced analytics dashboard
- [ ] Mobile native apps (React Native)
- [ ] Payment integration for event fees
- [ ] OpenAI integration for recommendations
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Advanced search with Elasticsearch
- [ ] Performance monitoring

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## ✉️ Support

For support, email support@stuact.com or create an issue in the repository.

---

**Happy Learning!** 🎉

Built with ❤️ for student engagement and activity management
