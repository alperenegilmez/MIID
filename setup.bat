@echo off
echo ==========================================
echo Expat Denmark - Project Setup
echo ==========================================
echo.
echo Checking for Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Node.js is not found in your PATH.
    echo Please install Node.js from https://nodejs.org/
    echo After installation, restart your computer and run this script again.
    echo.
    pause
    exit /b
)

echo Node.js found. Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to install dependencies.
    echo Please check the error message above.
    echo.
    pause
    exit /b
)

echo.
echo ==========================================
echo Setup Complete!
echo You can now run 'run.bat' to start the website.
echo ==========================================
pause
