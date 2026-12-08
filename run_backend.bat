@echo off
chcp 65001 >nul
title SmartChef backend :8888
cd /d "%~dp0backend"
where go >nul 2>nul || (echo Go is not installed: https://go.dev/dl & pause & exit /b)
echo API: http://localhost:8888   Swagger: http://localhost:8888/swagger/index.html
go run .
pause
