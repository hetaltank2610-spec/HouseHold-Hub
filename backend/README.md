# HomeCare Services Backend

Express.js backend API with MongoDB for the HomeCare Services application.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start MongoDB**
   Make sure MongoDB is running on your system:
   ```bash
   mongod
   ```

3. **Environment Variables**
   The `.env` file is already configured for local development:
   - MongoDB URI: `mongodb://localhost:27017/homecare`
   - JWT Secret: Change this in production
   - Port: 3000

4. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Alternative: Use the batch file**
   ```bash
   start-backend.bat
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Request Examples

**Register:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Login:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Database

The application uses MongoDB with the following collections:
- `registers` - User registration data (name, email, hashed password)
- `logins` - Login session data (email, userId, token, loginTime)

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Input validation
- CORS enabled for frontend integration

## Development

The server runs on `http://localhost:3000` and is configured to accept requests from the Angular frontend running on `http://localhost:4200`.