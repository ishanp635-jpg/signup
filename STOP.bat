@echo off
chcp 65001 > nul
title Stop BlockCert Services
cls
echo ======================================================================
echo                  STOPPING BLOCKCERT SERVICES
echo ======================================================================
echo.
echo Stopping Node.js processes on port 5000 and port 5173...
taskkill /F /FI "WINDOWTITLE eq BlockCert*" > nul 2>&1

echo.
echo ✅ BlockCert services stopped.
timeout /t 2 > nul
