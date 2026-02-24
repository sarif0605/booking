@echo off
echo ==========================================
echo    Luxury Ticketing System Installer
echo ==========================================

if not exist .env (
    echo [1/3] Creating .env file from template...
    copy .env.example .env
    echo .env created! Please edit it later with your real credentials.
) else (
    echo [1/3] .env file already exists, skipping...
)

echo [2/3] Building and starting containers...
docker-compose up -d --build

echo [3/3] Checking service status...
docker-compose ps

echo ==========================================
echo Setup Complete!
echo Admin Dashboard: http://localhost:3000
echo Backend API: http://localhost:3001
echo ==========================================
pause
