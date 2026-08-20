@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo TrendGroove - Offline Image Cache
echo ============================================
echo.

echo Installing Python dependency...
python -m pip install mysql-connector-python
if errorlevel 1 (
  echo.
  echo Failed to install mysql-connector-python.
  pause
  exit /b 1
)

echo.
echo Caching images from MySQL and project source...
python cache_images.py
set ERR=%ERRORLEVEL%

echo.
if %ERR% EQU 0 (
  echo All images were cached successfully.
  echo You can now use the site without internet for images.
) else (
  echo Some images could not be cached. Check the messages above.
)
echo.
pause
exit /b %ERR%
