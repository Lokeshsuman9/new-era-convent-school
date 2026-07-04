@echo off
title Start New ERA Convent School Portal
echo ========================================================
echo   STARTING NEW ERA CONVENT SCHOOL WEB PORTAL & CMS
echo ========================================================
echo.

:: 1. Start Backend Dev Server in a new window
echo [1/3] Launching Backend API Server (Port 5000)...
start "New Era Backend Server" cmd /k "cd backend && npm run dev"

:: 2. Start Frontend Dev Server in a new window
echo [2/3] Launching Next.js Frontend Server (Port 3002)...
start "New Era Frontend Server" cmd /k "cd frontend && npm run dev"

:: 3. Wait for servers to spin up
echo [3/3] Waiting for servers to initialize (5 seconds)...
timeout /t 5 /nobreak >nul

:: 4. Launch public portal in default web browser
echo Launching web browser...
start http://localhost:3002

echo.
echo ========================================================
echo   Project started successfully!
echo   - Public Portal: http://localhost:3002
echo   - Admin Panel:   http://localhost:3002/login
echo   - Backend API:   http://localhost:5000/health
echo ========================================================
pause
