@echo off
echo ========================================
echo Building Portfolio for Production
echo ========================================

echo.
echo Installing dependencies...
call npm install

echo.
echo Building project...
call npm run build

echo.
echo ========================================
echo Build Complete!
echo ========================================
echo.
echo Build files are in the 'dist' folder
echo.
echo TO DEPLOY:
echo 1. Install Vercel CLI: npm install -g vercel
echo 2. Run: vercel --prod
echo 3. Share the URL with anyone!
echo.
echo OR upload 'dist' folder to:
echo - Netlify: https://app.netlify.com/drop
echo - Vercel: https://vercel.com
echo - GitHub Pages
echo ========================================
pause
