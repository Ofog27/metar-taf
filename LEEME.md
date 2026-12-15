# METAR y TAF · app web

Un solo archivo: `index.html`. No necesita servidor ni claves.

## Subirlo a GitHub Pages
1. En github.com, crea un repositorio nuevo, por ejemplo `metar-taf` (público si tu cuenta es gratuita).
2. En el repositorio: **Add file → Upload files**, sube `index.html` y confirma con **Commit changes**.
3. **Settings → Pages**: en *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y **Save**.
4. En uno o dos minutos la app queda en `https://TU-USUARIO.github.io/metar-taf/`.

También puedes subir el mismo archivo a tu propio sitio.

## De dónde salen METAR y TAF
aviationweather.gov no permite que una página web lea sus datos directo (CORS). Por eso un workflow de GitHub Actions (`.github/workflows/datos.yml`) los baja cada 15 minutos y los guarda en la rama `datos` de este repositorio. La app los lee desde ahí.

- Aeródromos que se bajan: `data/stations.txt`, uno por línea. Un OACI agregado en la app que no esté en esa lista sale NIL.
- Para forzar una descarga: pestaña Actions → METAR y TAF → Run workflow.
- GitHub puede atrasar las corridas programadas unos minutos. Si el repositorio pasa 60 días sin cambios, GitHub pausa la programación; se reactiva en Actions.
- La app avisa si los datos tienen más de 45 minutos.

## Opción secundaria: proxy en Google Apps Script
Sirve para consultar cualquier OACI al momento. Si pegas su dirección en Ajustes → Proxy, la app lo usa en vez de la rama `datos`.

Para publicarlo (una sola vez):
1. Entra a script.google.com con tu cuenta Google y crea un proyecto nuevo.
2. Borra el contenido y pega todo `proxy-apps-script.gs`. Guarda.
3. Implementar → Nueva implementación → Tipo: App web.
4. Ejecutar como: Yo. Quién tiene acceso: Cualquier persona. Implementar y autoriza.
5. Copia la dirección que termina en `/exec` y pégala en **Ajustes → Proxy** de la app (o déjala fija en `PROXY_DEFAULT` dentro de `index.html`).

El proxy solo acepta consultas de metar, taf y stationinfo de aviationweather.gov y guarda cada respuesta 2 minutos.

## Fuentes
- METAR y TAF: aviationweather.gov (NOAA).
- Modelos: Open-Meteo.com (CC BY 4.0), GFS y ECMWF IFS.
- Borrador de estudio, no oficial. No apto para planificación de vuelo.
