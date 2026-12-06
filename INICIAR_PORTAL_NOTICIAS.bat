@echo off
title News about Eykard - Servidor Local
color 0E
echo ========================================================
echo   NEWS ABOUT EYKARD - Iniciando entorno local...
echo ========================================================
if not exist node_modules (
    echo Instalando dependencias por primera vez...
    call npm install
)
echo Abriendo navegador en http://localhost:3000 ...
start http://localhost:3000
node server.js
pause