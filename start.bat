@echo off
echo ========================================
echo DropKart - Starting Development Server
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to install dependencies
    echo Please check your internet connection and try again
    pause
    exit /b 1
)

echo.
echo [2/3] Setting up database...
call npx prisma generate
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to generate Prisma client
    pause
    exit /b 1
)

call npx prisma db push
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to setup database
    pause
    exit /b 1
)

echo.
echo [3/3] Starting development server...
echo.
echo ========================================
echo Server will start at http://localhost:3000
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call npm run dev

pause

