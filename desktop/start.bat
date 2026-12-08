@echo off
chcp 65001 > nul
rem 普段使い: ビルド済みのマインドマップをアプリとして開きます
cd /d "%~dp0"
call npx electron .
