@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required. & pause & exit /b 1)
echo Open http://127.0.0.1:8765/builder/ in your browser.
node builder\server.js
pause
