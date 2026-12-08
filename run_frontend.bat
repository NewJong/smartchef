@echo off
chcp 65001 >nul
title SmartChef frontend (web)
cd /d "%~dp0frontend"
where node >nul 2>nul || (echo Node.js is not installed: https://nodejs.org ^(LTS^) & pause & exit /b)
if not exist "node_modules" (
  echo [setup] npm install, the first time takes a few minutes...
  call npm install || (echo npm install FAILED & pause & exit /b)
)
echo Open: http://localhost:8081 (opens automatically, press w if not)
call npx expo start --web
pause
