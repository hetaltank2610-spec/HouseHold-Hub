# HomeCare Services - Frontend

A clean and professional Angular web application for home services booking.

## Features

- **Home Page**: Hero section with service categories
- **Services Page**: Categorized service listings
- **Login/Register**: User authentication
- **Booking Page**: Service booking form
- **Dashboard**: User dashboard with booking history
- **Responsive Design**: Mobile, tablet, and desktop friendly

## Technology Stack

- Angular 18+
- TypeScript
- Bootstrap 5
- HTML5/CSS3

## Installation

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```

4. Open browser and navigate to `http://localhost:4200`

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── services/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── booking/
│   │   │   └── dashboard/
│   │   ├── shared/
│   │   │   └── navbar/
│   │   ├── app-routing.module.ts
│   │   └── app.module.ts
│   ├── index.html
│   └── styles.css
└── package.json
```

## Demo Credentials

- Email: user@example.com
- Password: password

## Routes

- `/` - Home Page
- `/services` - Services Page
- `/login` - Login Page
- `/register` - Register Page
- `/booking` - Booking Page
- `/dashboard` - Dashboard (requires login)

## Build

Run `npm run build` to build the project. The build artifacts will be stored in the `dist/` directory.