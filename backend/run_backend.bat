@echo off
cd /d %~dp0
echo ❄️ Starting FrostForge Backend...
echo 🔧 Using WorldGen Virtual Environment...

REM Path to the WorldGen venv python
set VENV_PYTHON=..\WorldGen\venv\Scripts\python.exe

REM Install backend deps into that venv just in case (fastapi, uvicorn might be missing there)
%VENV_PYTHON% -m pip install -r requirements.txt

REM Run the app using that python
%VENV_PYTHON% -m uvicorn main:app --reload
pause
