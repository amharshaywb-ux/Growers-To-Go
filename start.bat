@echo off
echo.
echo  ========================================
echo   PLANTOPIA - Starting Development Server
echo  ========================================
echo.

:: Check if Node.js is available
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
  echo  [ERROR] Node.js not found. Opening with file:// instead...
  start "" "index.html"
  goto :end
)

:: Install http-server if needed and start
echo  Starting server at http://localhost:3000
echo  Press Ctrl+C to stop the server.
echo.
npx -y http-server . -p 3000 -o --cors -c-1 2>&1

:end
pause
