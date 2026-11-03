@echo off
title BlockCert - Smart Contract Test Suite
echo ==============================================================
echo          Running Solidity Smart Contract Unit Tests
echo ==============================================================
echo.
cd /d "%~dp0blockchain"
call npx hardhat test
echo.
echo ==============================================================
echo Tests execution complete.
echo ==============================================================
pause
