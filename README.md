# HomeCare Services

A complete full-stack web application for home services booking with clean separation between frontend and backend.

## Project Overview

HomeCare Services is a professional web application that allows users to book various home services like cleaning, plumbing, electrical work, carpentry, babysitting, and home chef services. The application features a clean, responsive design suitable for academic projects and demonstrations.

## Project Structure

```
HomeCare Services/
├── frontend/          # Angular Frontend Application
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/
│   │   │   └── shared/
│   │   └── styles.css
│   ├── package.json
│   └── README.md
├── backend/           # Node.js Express Backend API
│   ├── controllers/
│   ├── routes/
│   ├── data/
│   ├── server.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Features

### Frontend (Angular)
- **Clean UI Design**: Professional, minimal design with blue/green theme
- **Responsive Layout**: Works on mobile, tablet, and desktop
- **User Authentication**: Login and registration pages
- **Service Booking**: Complete booking form with validation
- **Dashboard**: User dashboard with booking history
- **Navigation**: Sticky navbar with proper routing

### Backend (Node.js/Express)
- **REST API**: Complete API for authentication, services, and bookings
- **JSON Storage**: Uses JSON files instead of database for simplicity
- **CORS Support**: Enables cross-origin requests
- **Error Handling**: Proper error responses and validation

## Quick Start

### Frontend Setup
```bash
cd frontend
npm install
npm start
# Open http://localhost:4200
```

### Backend Setup
```bash
cd backend
npm install
npm start
# API runs on http://localhost:3000
```

## Demo Credentials
- Email: user@example.com
- Password: password

## Pages & Routes

1. **Home (/)**: Hero section with service categories
2. **Services (/services)**: Categorized service listings
3. **Login (/login)**: User authentication
4. **Register (/register)**: New user registration
5. **Booking (/booking)**: Service booking form
6. **Dashboard (/dashboard)**: User dashboard (login required)

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/services` - Get all services
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get all bookings

## Technology Stack

### Frontend
- Angular 18+
- TypeScript
- Bootstrap 5
- HTML5/CSS3

### Backend
- Node.js
- Express.js
- JSON file storage
- CORS middleware

## Academic Features

- **Clean Code**: Well-commented and structured code
- **Separation of Concerns**: Clear frontend/backend separation
- **Professional Design**: Suitable for college presentations
- **Complete Functionality**: All major features implemented
- **Easy Setup**: Simple installation and running process

## Screenshots

The application features:
- Modern hero section with gradient background
- Service cards with hover effects
- Professional forms with validation
- Responsive navigation
- Clean dashboard interface

## Future Enhancements

- Database integration (MongoDB/MySQL)
- Payment gateway integration
- Real-time notifications
- Service provider management
- Advanced booking management

## License

This project is created for academic purposes and demonstrations.