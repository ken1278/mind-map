@echo off
chcp 65001 > nul
rem 初回だけ実行: 必要な部品をインストールします（数分かかります）
cd /d "%~dp0"
call npm install
cd /d "%~dp0..\web"
call npm install
echo.
echo セットアップ完了。start.bat（使う）か dev.bat（修正する）を開いてください。
pause
