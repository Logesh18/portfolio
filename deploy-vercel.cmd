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
echo Setting NON-secret AI settings (the API key is NOT set by this script)...
(echo openai-compatible)| call npx --yes vercel@latest env add AI_PROVIDER production >nul 2>&1
(echo https://generativelanguage.googleapis.com/v1beta/openai)| call npx --yes vercel@latest env add AI_BASE_URL production >nul 2>&1
(echo gemini-3.5-flash-lite)| call npx --yes vercel@latest env add AI_MODEL production >nul 2>&1
echo.
echo Deploying to production (this takes 1-3 minutes)...
call npx --yes vercel@latest deploy --prod --yes > deploy-output.txt 2>&1
type deploy-output.txt
echo.
echo ============================================================
echo  Done. The production URL is shown above (also saved in deploy-output.txt).
echo ============================================================
pause
