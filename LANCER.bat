@echo off
cd /d "%~dp0"
echo Ouverture du portfolio sur http://localhost:3000
start "" http://localhost:3000
where python >nul 2>nul && (python -m http.server 3000) || (npx --yes serve . -p 3000)
