@echo off
echo Cleaning old files...
if exist "node_modules" rmdir /s /q "node_modules"
if exist ".next" rmdir /s /q ".next"
if exist "package-lock.json" del /f "package-lock.json"
echo.
echo Installing dependencies...
npm install
echo.
echo Done! Run 'npm run dev' to start the project.
pause

