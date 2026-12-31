@echo off
setlocal
where py >nul 2>nul
if not errorlevel 1 goto launcher
where python >nul 2>nul
if not errorlevel 1 goto python
echo Python 3.10 or newer is required to rebuild lesson content.
echo The existing index.html still works without Python.
exit /b 1
:launcher
py -3 "%~dp0tools\build.py" %*
exit /b %errorlevel%
:python
python "%~dp0tools\build.py" %*
exit /b %errorlevel%
