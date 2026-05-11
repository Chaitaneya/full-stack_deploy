@echo off
REM Quick Start Script for Full Stack Application (Windows)

echo.
echo 🚀 Full Stack Application - Quick Start
echo ========================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker from https://www.docker.com
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose
    pause
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed
echo.
echo Starting services...
echo.

REM Build and start services
docker-compose up --build

echo.
echo 🎉 Application is running!
echo.
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend API: http://localhost:5000
echo.
echo Press Ctrl+C to stop services
pause
