@echo off
echo ================================================
echo  NeuroTech - Copying Assets to Project Folder
echo ================================================
echo.

set "BRAIN=C:\Users\Yoga Slim 7\.gemini\antigravity-ide\brain\5e8dfa3d-85e0-414f-82d5-ba3e10abf377"
set "DEST=%~dp0assets"

if not exist "%DEST%" mkdir "%DEST%"

echo Copying body scan image...
copy /Y "%BRAIN%\quick_info_body_scan_1784469253271.png" "%DEST%\body_scan.png"

echo Copying brain scan image...
copy /Y "%BRAIN%\neural_interface_brain_scan_1784469266579.png" "%DEST%\brain_scan.png"

echo Copying hero image...
copy /Y "%BRAIN%\cyborg_hero_1784468749267.png" "%DEST%\cyborg_hero.png"

echo Copying avatar image...
copy /Y "%BRAIN%\cyborg_avatar_1784468763339.png" "%DEST%\cyborg_avatar.png"

echo.
echo ================================================
echo  All assets copied! Open index.html to view.
echo ================================================
pause
