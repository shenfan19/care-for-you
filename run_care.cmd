@echo off
rem Serve the frontend over HTTP for local play and LM pack debugging.
setlocal
cd /d "%~dp0"
set CARE_PORT=8782
echo Starting Care for You at http://127.0.0.1:%CARE_PORT%/
node tools\serve_local.js
