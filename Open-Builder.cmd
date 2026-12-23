@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is required. & pause & exit /b 1)

set PORT=%CNV_BUILDER_PORT%
if "%PORT%"=="" set PORT=8765
set URL=http://127.0.0.1:%PORT%/proposal-builder/

powershell -NoProfile -Command "try { (New-Object Net.WebClient).DownloadString('%URL%') | Out-Null; exit 0 } catch { exit 1 }" >nul 2>nul
if errorlevel 1 (
  start "" /min cmd /c "set CNV_WORKSPACE_DIR=%~dp0workspace&& node he-thong\proposal-builder\server.js"
) else (
  start "" "%URL%"
)
exit
