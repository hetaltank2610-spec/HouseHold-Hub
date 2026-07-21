@echo off
echo Starting HomeCare Services Application...
echo.
echo Installing dependencies...
cd frontend
call npm install
cd ..\backend
call npm install
cd ..
echo.
echo Starting servers...
start "Backend" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak > nul
start "Frontend" cmd /k "cd frontend && npm start"
echo.
echo Both servers are starting...
echo Backend: http://localhost:3000
echo Frontend: http://localhost:4200
pause