@echo off
rem Edit mode: starts the dev server and opens the app.
rem Saving files under web\src updates the app screen automatically.
cd /d "%~dp0"
if exist "web\node_modules.tar" if not exist "web\node_modules\.unpacked" (
  echo First run: unpacking parts. Please wait a few minutes...
  tar -xf "web\node_modules.tar" -C web && echo done> "web\node_modules\.unpacked"
)
set "PATH=%~dp0desktop\node;%PATH%"
set NODE_OPTIONS=--openssl-legacy-provider
start "mindmap-dev-server" /d "%~dp0web" cmd /k node node_modules\@vue\cli-service\bin\vue-cli-service.js serve
set MINDMAP_DEV=1
start "" "%~dp0desktop\node_modules\electron\dist\electron.exe" "%~dp0desktop"
