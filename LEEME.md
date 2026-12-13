# METAR y TAF · app web

Un solo archivo: `index.html`. No necesita servidor ni claves.

## Subirlo a GitHub Pages
1. En github.com, crea un repositorio nuevo, por ejemplo `metar-taf` (público si tu cuenta es gratuita).
2. En el repositorio: **Add file → Upload files**, sube `index.html` y confirma con **Commit changes**.
3. **Settings → Pages**: en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y **Save**.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/metar-taf/`.

También puedes subir el mismo archivo a tu propio sitio.

## Si no aparecen METAR y TAF
El navegador puede bloquear la lectura directa de aviationweather.gov (CORS). En **Ajustes** puedes poner un proxy CORS; la app antepone esa dirección a cada consulta.

## Fuentes
- METAR y TAF: aviationweather.gov (NOAA).
- Modelos: Open-Meteo.com (CC BY 4.0), GFS y ECMWF IFS.
- Borrador de estudio, no oficial. No apto para planificación de vuelo.
