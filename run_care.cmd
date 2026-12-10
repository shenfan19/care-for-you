@echo off
title 宜室宜家 Care - 前台本地 HTTP 服务
echo [宜室宜家 Care / 前台本地 HTTP 服务] 正在启动；地址：http://127.0.0.1:8782/
rem Serve the frontend over HTTP for local play and LM pack debugging.
setlocal
cd /d "%~dp0"
set CARE_PORT=8782
echo Starting Care for You at http://127.0.0.1:%CARE_PORT%/
node tools\serve_local.js
