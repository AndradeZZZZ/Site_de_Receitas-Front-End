@echo off
cd /d "%~dp0"
echo Iniciando Passaporte de Sabores em http://localhost:8000
start "Passaporte de Sabores" http://localhost:8000/index.php
php -S localhost:8000
pause
