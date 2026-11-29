@echo off
title SkillCampus Frontend Launcher
echo ===================================================
echo   Starting SkillCampus Peer Skill Exchange App...
echo ===================================================
echo.
if exist "start_server.py" (
    python start_server.py
) else (
    start index.html
)
pause
