@echo off
:: OAuthBridge - Fresh Install Script
:: This script reinstalls dependencies and starts the server

echo ========================================
echo OAuthBridge - Fresh Install
echo ========================================
echo.

:: Step 1: Install dependencies
echo [1/2] Installing dependencies...
npm install

if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)

:: Step 2: Done
echo [2/2] Installation completed!
echo.
echo ========================================
echo INSTALLATION COMPLETE!
echo ========================================
echo.
echo To start the server locally:
echo   npm run dev
echo.
echo Deployed at: https://oauth-bridge.vercel.app
echo.
pause
