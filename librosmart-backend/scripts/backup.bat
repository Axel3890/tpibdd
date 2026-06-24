@echo off

where mongodump >nul 2>&1

if errorlevel 1 (
    echo ERROR: mongodump no se encuentra en el PATH.
    echo Instale MongoDB Database Tools y agregue la carpeta bin al PATH.
    pause
    exit /b
)

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set FECHA=%%i

mkdir "..\resguardos_tpi\%FECHA%" 2>nul

mongodump ^
--uri="mongodb+srv://admin_librosmart:E4AUR3rPY6rPKJUR@librosmartcluster.tevca8i.mongodb.net/?appName=LibrosMartCluster" ^
--out "..\resguardos_tpi\%FECHA%"

echo.
echo Backup completado correctamente.
pause