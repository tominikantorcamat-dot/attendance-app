# Backend Server

REST API untuk aplikasi absensi dengan foto dan lokasi.

## Setup

```bash
npm install
npm run dev
```

## Environment Variables

Buat file `.env`:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Attendance
- `POST /api/attendance/check-in` - Check-in with photo & location
- `POST /api/attendance/check-out` - Check-out with photo & location
- `GET /api/attendance/today` - Get today's attendance
- `GET /api/attendance/history` - Get attendance history

### Locations
- `GET /api/locations` - Get all locations
- `POST /api/locations` - Create location (Admin)
- `GET /api/locations/:id` - Get location detail
- `PUT /api/locations/:id` - Update location (Admin)
- `DELETE /api/locations/:id` - Delete location (Admin)

### Reports
- `GET /api/reports/daily` - Daily report (Admin)
- `GET /api/reports/monthly` - Monthly report (Admin)
- `GET /api/reports/user/:userId` - User report

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user detail
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)
