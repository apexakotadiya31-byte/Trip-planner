# Trip Planner App

A full-stack MERN application for planning, saving, and managing travel itineraries.
Built with MongoDB, Express.js, React (Vite), and Node.js.

## Features

- **User Authentication**: Secure JWT-based auth and bcrypt password hashing.
- **Trip Management**: Create, edit, delete, and view your itineraries.
- **Explore Community Trips**: See trips created by others, categorized by adventure, luxury, budget, etc.
- **Modern UI**: Fully responsive frontend built with Tailwind CSS, leveraging Lucide React for crisp iconography.

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account (or local MongoDB)

### 1. Database Configuration

Navigate to the backend environment file (`backend/.env`) and replace the `MONGODB_URI`:
```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
JWT_SECRET=super_secret_jwt_key_for_trip_planner
```

### 2. Running the Backend

```bash
cd backend
npm install
npm run dev
```
The API server will start on http://localhost:5000.

### 3. Running the Frontend

In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The React app will start on http://localhost:5173.

## Deployment Notes

- **Frontend**: Designed to be deployed on Vercel or Netlify. Add your backend URL to Axios interceptors or environment variables.
- **Backend**: Can be hosted on Render or Heroku. Make sure all `.env` variables are securely set.
- **Database**: Use MongoDB Atlas for cloud deployment.
