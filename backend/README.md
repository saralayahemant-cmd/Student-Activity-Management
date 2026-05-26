# StuAct Backend API

Student Activity Management System Backend built with Express.js and MongoDB.

## Features

- JWT Authentication with role-based access control
- Event Management with registration and capacity tracking
- Leaderboard with XP system and badges
- Team collaboration system
- Resource booking with slot management
- Mood check-in system with wellbeing tracking
- Activity feed with social features
- Digital certificates
- XP transaction tracking

## Prerequisites

- Node.js 14+
- MongoDB 4.4+
- npm or yarn

## Installation

1. **Clone and navigate to backend**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set:

   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/stuact
   JWT_SECRET=your_secret_key_here
   JWT_EXPIRE=7d
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start MongoDB**

   ```bash
   # Using Docker (optional)
   docker run -p 27017:27017 --name mongodb -d mongo:latest

   # Or if MongoDB is installed locally
   mongod
   ```

## Running the Server

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

Server will run on `http://localhost:5000`

## Database Seeding

To populate the database with sample data:

```bash
npm run seed
```

This creates:

- 1 admin user (admin@stuact.com / password: 123456)
- 2 organizer users (john@stuact.com, sarah@stuact.com / password: 123456)
- 20 student users (password: 123456)
- 15 sample events
- 5 teams
- Badges, resources, bookings, moods, and more

## API Documentation

### Authentication Endpoints

#### Register

- **POST** `/api/auth/register`
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "123456",
    "role": "student",
    "department": "CSE"
  }
  ```

#### Login

- **POST** `/api/auth/login`
  ```json
  {
    "email": "john@example.com",
    "password": "123456"
  }
  ```

#### Get Current User

- **GET** `/api/auth/me`
  - Requires: Authorization Bearer token

### Events Endpoints

- **GET** `/api/events` - Get all events (with pagination, filtering)
- **GET** `/api/events/:id` - Get event details
- **POST** `/api/events` - Create event (organizer/admin only)
- **POST** `/api/events/:id/register` - Register for event
- **POST** `/api/events/:id/cancel-registration` - Cancel registration

### Leaderboard Endpoints

- **GET** `/api/leaderboard` - Get leaderboard
- **GET** `/api/leaderboard/badges/:userId` - Get user badges
- **GET** `/api/leaderboard/badges/me` - Get my badges

### Teams Endpoints

- **GET** `/api/teams` - Get all teams
- **GET** `/api/teams/:id` - Get team details
- **POST** `/api/teams` - Create team
- **POST** `/api/teams/:id/join` - Request to join team
- **POST** `/api/teams/:id/approve-request/:requestId` - Approve join request
- **POST** `/api/teams/:id/announcements` - Add announcement

### Resource Booking Endpoints

- **GET** `/api/bookings/resources` - Get all resources
- **GET** `/api/bookings/resources/:id` - Get resource details
- **POST** `/api/bookings/bookings` - Create booking
- **GET** `/api/bookings/bookings/me` - Get my bookings
- **POST** `/api/bookings/bookings/:id/cancel` - Cancel booking

### Mood Endpoints

- **POST** `/api/mood` - Check in mood
- **GET** `/api/mood/me` - Get my mood history
- **GET** `/api/mood/timeline` - Get mood timeline

### Feed Endpoints

- **GET** `/api/feed` - Get activity feed
- **POST** `/api/feed/:id/like` - Like feed event
- **GET** `/api/feed/suggested-students` - Get suggested students

### Certificates Endpoints

- **GET** `/api/certificates/me` - Get my certificates
- **GET** `/api/certificates/:id` - Get certificate details

### Student Endpoints

- **GET** `/api/students/:userId/public-profile` - Get public profile

## API Response Format

All responses follow this format:

```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

## Error Handling

Errors are returned with appropriate status codes:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message"
}
```

## Models

### User

- Stores user information with role-based access
- Supports admin, organizer, student roles
- Password hashing with bcryptjs

### Event

- Event details with category, capacity, XP rewards
- Organizer tracking
- Soft delete support

### Registration

- Links students to events
- Tracks registration status

### XPTransaction

- Logs all XP earned/changes
- Tracks reason and reference

### Badge

- Badge definitions with requirements
- Icon and description

### StudentBadge

- Links students to earned badges
- Tracks unlock time

### Team

- Team information with leader
- Members and join requests
- Announcements and checklist

### Resource

- Resources (rooms/equipment) with availability
- Location and capacity

### Booking

- Resource booking with time slots
- Status tracking

### Mood

- Daily mood entry
- Personal notes

### FeedEvent

- Social activity feed
- Like system

### Notification

- User notifications
- Read status

### Certificate

- Digital certificates
- Unique certificate numbers

## Testing

Use Postman or cURL to test endpoints:

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@stuact.com","password":"123456"}'

# Get events
curl -X GET http://localhost:5000/api/events

# Register for event (with token)
curl -X POST http://localhost:5000/api/events/:eventId/register \
  -H "Authorization: Bearer <token>"
```

## Deployment

### Using PM2

```bash
npm install -g pm2
pm2 start server.js --name "stuact-api"
pm2 save
```

### Using Docker

```bash
docker build -t stuact-api .
docker run -p 5000:5000 --env-file .env stuact-api
```

## Project Structure

```
backend/
├── controllers/        # Route handlers
├── routes/            # API routes
├── models/            # Mongoose schemas
├── middleware/        # Auth, error handling
├── services/          # Business logic
├── config/            # Database config
├── utils/             # Helpers and utilities
├── jobs/              # Background jobs
├── seed/              # Database seeding
├── server.js          # Main server file
├── package.json       # Dependencies
└── .env.example       # Environment template
```

## Security Features

- JWT authentication
- Password hashing with bcryptjs
- CORS protection
- Rate limiting
- Helmet for security headers
- Input validation on mongoose schemas

## License

MIT
