/**
 * Proxy para la app METAR y TAF (Ofog27/metar-taf).
 * aviationweather.gov no permite lectura directa desde el navegador (CORS),
 * así que este script la hace desde Google y devuelve el texto tal cual.
 * Solo acepta direcciones de aviationweather.gov/api/data para metar, taf y stationinfo.
 * Guarda cada respuesta 2 minutos para no cargar el servidor de NOAA.
 *
 * Publicar: Implementar → Nueva implementación → Tipo: App web →
 * Ejecutar como: Yo → Quién tiene acceso: Cualquier persona → Implementar.
 * Copia la dirección que termina en /exec.
 */
var PERMITIDO = /^https:\/\/aviationweather\.gov\/api\/data\/(metar|taf|stationinfo)\?[A-Za-z0-9=&,._-]{1,300}$/;

function doGet(e) {
  var u = (e && e.parameter && e.parameter.u) || '';
  if (!PERMITIDO.test(u)) return salida('ERROR: direccion no permitida');
  var cache = CacheService.getScriptCache();
  var clave = Utilities.base64EncodeWebSafe(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, u));
  var guardado = cache.get(clave);
  if (guardado !== null) return salida(guardado);
  var r;
  try {
    r = UrlFetchApp.fetch(u, {
      muteHttpExceptions: true,
      followRedirects: true,
      headers: { 'User-Agent': 'metar-taf-app (Google Apps Script)' }
    });
  } catch (err) {
    return salida('ERROR: ' + err);
  }
  var codigo = r.getResponseCode();
  if (codigo === 204) return salida('');
  if (codigo !== 200) return salida('ERROR: HTTP ' + codigo);
  var texto = r.getContentText();
  try { cache.put(clave, texto, 120); } catch (err) { /* respuesta muy grande: no se guarda */ }
  return salida(texto);
}

function salida(texto) {
  return ContentService.createTextOutput(texto).setMimeType(ContentService.MimeType.TEXT);
}
