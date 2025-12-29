@echo off
echo ========================================
echo Quick Deploy to Vercel (FREE)
echo ========================================

echo.
echo Step 1: Building project...
call npm run build

echo.
echo Step 2: Deploying to Vercel...
echo (You'll need to login with GitHub/Google)
call npx vercel --prod

echo.
echo ========================================
echo Done! Your site is now live!
echo Share the URL with anyone!
echo ========================================
pause
