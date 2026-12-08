@echo off
rem Edit mode: starts the dev server and opens the app.
rem Saving files under web\src updates the app screen automatically.
rem Logs: edit-mode.log (launcher) and devserver.log (dev server)
cd /d "%~dp0"
echo [%date% %time%] edit mode start> edit-mode.log
if exist "web\node_modules.tar" if not exist "web\node_modules\.unpacked" (
  echo First run: unpacking parts. Please wait a few minutes...
  tar -xf "web\node_modules.tar" -C web >> edit-mode.log 2>&1
  if not errorlevel 1 echo done> "web\node_modules\.unpacked"
)
set "PATH=%~dp0desktop\node;%PATH%"
set NODE_OPTIONS=--openssl-legacy-provider
echo [%time%] starting dev server>> edit-mode.log
netstat -ano | findstr ":8080 " | findstr LISTENING >nul || start "mindmap-dev-server" /min /d "%~dp0web" cmd /c "node node_modules\@vue\cli-service\bin\vue-cli-service.js serve > ..\devserver.log 2>&1"
set NODE_OPTIONS=
set MINDMAP_DEV=1
echo [%time%] starting app>> edit-mode.log
start "" "%~dp0desktop\node_modules\electron\dist\electron.exe" "%~dp0desktop"
echo [%time%] launched>> edit-mode.log
