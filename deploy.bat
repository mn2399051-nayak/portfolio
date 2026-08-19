@echo off
echo ============================================
echo   Manish Nayak Portfolio - Build & Deploy
echo ============================================
echo.

:: Refresh PATH to pick up newly installed Node.js
SET "PATH=%ProgramFiles%\nodejs;%PATH%"
SET "PATH=%APPDATA%\npm;%PATH%"

:: Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please:
    echo   1. Download from https://nodejs.org
    echo   2. Install the LTS version
    echo   3. RESTART your computer
    echo   4. Run this script again
    pause
    exit /b 1
)

echo [OK] Node.js: 
node --version
echo [OK] npm:
npm --version
echo.

echo [1/3] Installing dependencies...
npm install
if %errorlevel% neq 0 ( echo Install failed! & pause & exit /b 1 )

echo.
echo [2/3] Building for production...
npm run build
if %errorlevel% neq 0 ( echo Build failed! & pause & exit /b 1 )

echo.
echo [3/3] Installing Netlify CLI and deploying...
npm install -g netlify-cli
netlify deploy --prod --dir=dist

echo.
echo ============================================
echo   DONE! Your site is live on Netlify!
echo ============================================
pause
