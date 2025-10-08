@echo off
echo Removing node_modules from git tracking...
cd c:\Users\shanu.Nustartz\Desktop\StudyOS

git rm -r --cached frontend/node_modules
git rm -r --cached backend/venv
git rm -r --cached backend/__pycache__

echo.
echo Adding .gitignore rules...
git add .gitignore

echo.
echo Committing changes...
git commit -m "Remove node_modules and unnecessary files from git tracking"

echo.
echo Done! node_modules is now ignored.
pause
