@echo off
setlocal enabledelayedexpansion
REM WorkGrid Mobile - recording / quality helper
REM Run from the mobile folder: powershell -File scripts\run-recording.cmd

echo ==========================================
echo WorkGrid Mobile - Recording Checklist
echo ==========================================
echo.

echo [1/3] Running typecheck...
call npm run typecheck
if errorlevel 1 (
  echo [FAIL] Typecheck failed. Fix errors before recording.
  exit /b 1
)
echo [OK] Typecheck passed.
echo.

echo [2/3] Running tests...
call npm test
if errorlevel 1 (
  echo [FAIL] Tests failed. Fix before recording.
  exit /b 1
)
echo [OK] All tests passed.
echo.

echo [3/3] Building EAS preview APK...
call npm run build:preview
if errorlevel 1 (
  echo [WARN] EAS build failed or skipped. Ensure `eas login` and project setup.
  exit /b 1
)
echo [OK] EAS preview build finished. Install the APK and verify on a device/emulator.
echo.

echo ==========================================
echo Recording steps:
echo  1. Record from installed APK, signed out/fresh.
echo  2. Show sign in, create account, validation, all 4 tabs, task update, site map + camera (allow & deny).
echo  3. Show shared state in Records, persistence after close/reopen.
echo  4. Show loading/empty/error states (airplane mode -> retry).
echo  5. Show tests, typecheck, EAS build page, GitHub contributors.
echo  6. State limitations and next steps. Keep video <= 20 min.
echo ==========================================

endlocal
