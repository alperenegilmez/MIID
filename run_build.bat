@echo off
title Build and Zip for Spaceship

echo ===================================
echo  Building Your Next.js Static Site
echo ===================================
echo.

echo Step 1: Running 'npm run build' to create the 'out' folder...
echo This may take a minute.
echo.
call npm run build

:: Check if the 'out' folder was created
if not exist out (
    echo.
    echo ERROR: The 'out' folder was not created. Build may have failed.
    pause
    exit /b
)

echo.
echo Build complete!
echo.
echo Step 2: Zipping the contents of the 'out' folder into 'website.zip'...
echo.

:: Use PowerShell (built into Windows) to zip the contents. 
:: -Force will overwrite any old zip file.
powershell -NoProfile -ExecutionPolicy Bypass -Command "Compress-Archive -Path out\* -DestinationPath website.zip -Force"

:: Check if the zip was created
if not exist website.zip (
    echo.
    echo ERROR: Failed to create 'website.zip'.
    echo Make sure PowerShell is working on your system.
    pause
    exit /b
)

echo.
echo ===================================
echo  SUCCESS!
echo ===================================
echo.
echo Your website is ready in 'website.zip'.
echo.
echo Next step: Upload 'website.zip' to your Spaceship File Manager.
echo.
pause
