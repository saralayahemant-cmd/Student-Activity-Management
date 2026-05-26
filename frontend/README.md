# StuAct Frontend

Student Activity Management System Frontend built with React, Vite, and Tailwind CSS.

## Features

- Authentication with JWT
- Dashboard with XP tracking
- Events browsing and registration
- Leaderboard with top 3 podium
- Mood check-in with daily tracking
- Team collaboration
- Resource booking
- Activity feed with infinite scroll
- Digital certificates
- Responsive design with Tailwind CSS

## Prerequisites

- Node.js 14+
- npm or yarn

## Installation

1. **Navigate to frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Running the Application

### Development Mode

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### Production Build

```bash
npm run build
```

## File Structure

```
frontend/
├── src/
│   ├── pages/           # Page components
│   ├── components/      # Reusable components
│   ├── services/        # API integration
│   ├── hooks/           # Custom React hooks
│   ├── context/         # Zustand stores
│   ├── layouts/         # Layout components
│   ├── utils/           # Helper functions
│   ├── assets/          # Images, icons
│   ├── index.css        # Global styles
│   ├── App.jsx          # Main App component
│   └── main.jsx         # Entry point
├── public/              # Static files
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## Pages

### Authen tication

- **Login** - User login page
- **Register** - New user registration

### Main Application

- **Dashboard** - Overview with stats, upcoming events, badges, leaderboard preview
- **Events** - Browse and filter events with search and pagination
- **Leaderboard** - Ranked leaderboard with top 3 podium and badges
- **Mood Check-in** - Daily mood tracking with optional notes
- **Teams** - Browse, create, and join teams
- **Resource Booking** - Book rooms and equipment with calendar
- **Activity Feed** - Infinite scroll social feed with likes
- **Certificates** - View and download earned certificates
- **My Activities** - Track registered events

## Key Features

### Search & Filters

- Debounced event search
- Category filtering
- Date and XP range filters
- Pagination support

### State Management

- Zustand for global state
- Context stores for major features
- Local storage for auth tokens

### API Integration

- Axios with Bearer token interceptor
- Centralized service layer
- Error handling and toast notifications

### UI/UX

- Glassmorphism design with Tailwind CSS
- Responsive grid layouts
- Smooth animations and transitions
- Skeleton loaders for data
- Empty states
- Error boundaries

### Real-time Features

- IntersectionObserver for infinite scroll
- Live feed updates
- Instant registration feedback

## Styling

### Tailwind CSS

All components use Tailwind CSS utility classes for styling. Custom configurations:

- Primary color: `#6366f1`
- Secondary color: `#8b5cf6`
- Glassmorphism effect utility classes

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible sidebar on mobile

## API Endpoints Integration

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Events

- `GET /api/events` - Get all events with filters
- `POST /api/events/:id/register` - Register for event
- `POST /api/events/:id/cancel-registration` - Cancel registration

### Leaderboard

- `GET /api/leaderboard` - Get leaderboard
- `GET /api/leaderboard/badges/me` - Get user badges

### Teams

- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create team
- `POST /api/teams/:id/join` - Join team

### Resource Booking

- `GET /api/bookings/resources` - Get resources
- `POST /api/bookings/bookings` - Create booking
- `GET /api/bookings/bookings/me` - Get my bookings

### Mood

- `POST /api/mood` - Check in mood
- `GET /api/mood/me` - Get mood history
- `GET /api/mood/timeline` - Get mood timeline

### Feed

- `GET /api/feed` - Get activity feed
- `POST /api/feed/:id/like` - Like feed event
- `GET /api/feed/suggested-students` - Get suggested students

### Certificates

- `GET /api/certificates/me` - Get my certificates

## Performance Optimization

- Code splitting with React Router
- Lazy loading images
- Debounced search input
- IntersectionObserver for infinite scroll
- Optimistic UI updates
- Efficient re-renders with Zustand

## Security

- JWT token storage in localStorage
- Bearer token in Authorization header
- Protected routes with ProtectedRoute component
- Automatic token validation and refresh on 401
- CORS enabled

## Testing

### Manual Testing

1. Login with demo credentials:
   - Email: admin@stuact.com
   - Password: 123456

2. Navigate between pages using sidebar
3. Test event registration/cancellation
4. Check mood check-in
5. View leaderboard

## Deployment

### Vercel

```bash
npm run build
# Upload the dist folder to Vercel
```

### Docker

```bash
docker build -t stuact-frontend .
docker run -p 3000:3000 stuact-frontend
```

### Traditional Server

```bash
npm run build
# Upload dist folder to your server
# Configure server to serve index.html for all routes
```

## Troubleshooting

### API Connection Issues

- Ensure backend is running on `http://localhost:5000`
- Check CORS settings in backend
- Verify `REACT_APP_API_URL` in `.env`

### Authentication Issues

- Clear localStorage and reload
- Re-login
- Check JWT token expiration

### Page Not Found

- React Router needs catch-all route
- SPA configuration on server

## License

MIT
