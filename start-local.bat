@echo off
title Fortune Lane (local network)
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is not installed on this computer.
  echo  Install the LTS version from https://nodejs.org then double-click this file again.
  echo.
  pause
  exit /b 1
)
start "" http://localhost:3000
node local\server.mjs
pause
