@echo off
title Care for You - Local Web Server
setlocal
set "CARE_PORT=8782"
set "LM_OPEN_BROWSER=1"
node "%~dp0tools\serve_local.js"
