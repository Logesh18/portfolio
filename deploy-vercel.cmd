@echo off
setlocal
cd /d "%~dp0"
title Logesh Portfolio - Vercel deploy
echo ============================================================
echo  Logesh Portfolio - deploying to Vercel
echo  (.env.local and other secrets are excluded via .vercelignore)
echo ============================================================
echo.
call npx --yes vercel@latest whoami >nul 2>&1
if errorlevel 1 (
  echo You are not logged in to Vercel. A browser window will open - please sign in.
  call npx --yes vercel@latest login
)
echo.
echo Linking project "logesh-portfolio"...
call npx --yes vercel@latest link --yes --project logesh-portfolio
echo.
echo (AI settings: only AI_API_KEY is needed, add it in Vercel - Settings - Environment Variables)
