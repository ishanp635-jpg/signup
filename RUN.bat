@echo off
title BlockCert Application Runner
cd /d "%~dp0"
node run.js
if %errorlevel% neq 0 (
    echo.
    echo An error occurred while starting BlockCert.
    pause
)
