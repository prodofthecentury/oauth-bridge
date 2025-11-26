@echo off
echo.
echo ================================================
echo  OAuthBridge Web App - Development Server
echo ================================================
echo.

cd /d %~dp0

:: Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] First time setup - Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
)

:: Check if TypeScript is compiled
if not exist "dist\server.js" (
    echo [INFO] Building TypeScript...
    call npm run build
    if errorlevel 1 (
        echo [ERROR] TypeScript build failed
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting OAuth Bridge server...
echo [INFO] Server will be available at: http://localhost:3000
echo [INFO] API Status: http://localhost:3000/api/status
echo [INFO] Dashboard: http://localhost:3000/dashboard
echo.
echo [TIP] To use with desktop app, set baseUrl to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

:: Start the development server
call npm run dev
