@echo off
cd /d "%~dp0"
if not exist node_modules (
  call npm.cmd ci
  if errorlevel 1 goto error
)
call npm.cmd run dev
exit /b %errorlevel%
:error
pause
exit /b 1
