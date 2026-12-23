@echo off
echo Starting Axum Artifact Gallery - All Services
echo ================================================

echo Starting Backend (port 5000)...
start "Backend" cmd /k "cd backend && npm run dev"

echo Starting Frontend (port 3000)...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo Starting Admin Panel (port 5174)...
start "Admin" cmd /k "cd admin && npm run dev"

echo All services started!
echo   Frontend: http://localhost:3000
echo   Admin:    http://localhost:5174
echo   Backend:  http://localhost:5000
