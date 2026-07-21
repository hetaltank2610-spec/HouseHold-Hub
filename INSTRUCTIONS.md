# How to Run HomeCare Services

## Quick Start (Windows)
1. Double-click `start.bat` to automatically install dependencies and start both servers

## Manual Start
1. Install dependencies:
   ```
   npm run install-all
   ```

2. Start both servers:
   ```
   npm start
   ```

## Individual Server Start
- Backend only: `npm run start-backend`
- Frontend only: `npm run start-frontend`

## Access URLs
- Frontend: http://localhost:4200
- Backend API: http://localhost:3000

## Demo Login
- Email: user@example.com
- Password: password

## Troubleshooting
If you get errors:
1. Make sure Node.js is installed
2. Run `npm run install-all` first
3. Check if ports 3000 and 4200 are available