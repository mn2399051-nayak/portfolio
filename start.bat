@echo off
echo ============================================
echo   Manish Nayak Portfolio - Setup Script
echo ============================================
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is NOT installed!
    echo.
    echo Please install Node.js first:
    echo   1. Go to: https://nodejs.org
    echo   2. Download and install the LTS version
    echo   3. Restart your terminal / computer
    echo   4. Run this script again
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version

echo.
echo Installing dependencies...
npm install

if %errorlevel% neq 0 (
    echo [ERROR] npm install failed!
    pause
    exit /b 1
)

echo.
echo ============================================
echo   Starting development server...
echo   Open: http://localhost:5173
echo ============================================
echo.
npm run dev

pause
