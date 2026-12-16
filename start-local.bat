@echo off
REM Serves the portfolio at http://localhost:5173 and opens it in your browser.
cd /d "%~dp0"
start "" http://localhost:5173
python -m http.server 5173
