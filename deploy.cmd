@echo off
REM Publica el sitio BFC Consultora a Netlify (producción)
REM Uso: doble clic en este archivo, o ejecutar "deploy" en la terminal
cd /d "%~dp0"
echo Publicando BFC Consultora en Netlify...
netlify deploy --prod --dir=.
echo.
echo Listo. Sitio: https://bfc-consultores.netlify.app
pause
