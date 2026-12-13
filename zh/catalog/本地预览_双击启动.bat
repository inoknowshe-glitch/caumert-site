@echo off
setlocal
cd /d "%~dp0"
echo Starting CAUMERT V16.0 local preview...
where py >nul 2>nul
if %errorlevel%==0 goto use_py
where python >nul 2>nul
if %errorlevel%==0 goto use_python
echo Python 3 is required for local preview. Install Python, then run this file again.
pause
exit /b 1
:use_py
start "" http://127.0.0.1:8765/
py -3 -m http.server 8765 --bind 127.0.0.1
goto end
:use_python
start "" http://127.0.0.1:8765/
python -m http.server 8765 --bind 127.0.0.1
:end
