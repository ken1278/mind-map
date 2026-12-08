@echo off
chcp 65001 > nul
rem 修正用: 開発サーバーを起動し、アプリ画面を見ながらソースを直せます
rem web\src の中のファイルを保存すると、画面が自動で更新されます
set NODE_OPTIONS=--openssl-legacy-provider
start "mindmap-dev-server" /d "%~dp0..\web" cmd /k npm run serve
cd /d "%~dp0"
set MINDMAP_DEV=1
call npx electron .
