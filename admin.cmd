@echo off
cd /d "%~dp0"
if not exist node_modules call npm ci
set ADMIN=1
start "" cmd /c "timeout /t 8 >nul & start http://localhost:3000/admin/"
call npx next dev -H 127.0.0.1
