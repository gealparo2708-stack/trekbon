# Trekking Bongará — reproducción corregida

## Abrir
Extrae el ZIP, abre la carpeta en VS Code y ejecuta `npm ci` y `npm run dev`. Abre la URL que muestre la terminal. No abras index.html con doble clic. Para producción: `npm run build`, luego sirve dist por HTTP/HTTPS.

## Correcciones
- Video inicial recuperado del original completo: 485 fotogramas. La copia anterior estaba truncada.
- Inicio 3840×2160 a 24000/1001 fps y visor 1920×1080 a 30 fps: todos los fotogramas son independientes (GOP 1).
- Carga en memoria por segmentos de aproximadamente un segundo. Se solicita primero el segmento de la posición del scroll, luego hasta seis segundos por delante y dos por detrás. No espera el archivo completo.
- Caché compartida de segmentos comprimidos en RAM, limitada a 128 MiB. El navegador conserva además su búfer de reproducción; se retiran tramos lejanos para limitar su uso. La caché HTTP permite reutilizar descargas.
- Visor precargado desde destinos; portal y cierre precargados desde su sección anterior. Los videos fuera de pantalla se pausan y vuelven a reproducirse al entrar.
- Portal y cierre en bucle, silenciados, con reproducción inline y botón de recuperación manual. Se respeta movimiento reducido.
- El botón del video final ya no se superpone al título.

## Calidad y límites
Se conserva la resolución y la cadencia. Inicio H.264 CRF 18; visor reutiliza su codificación all-I; portal CRF 20 y cierre CRF 18. Las recodificaciones no son sin pérdida. No se agrega grano.
Los videos de alta calidad ocupan bastante espacio: el ZIP es grande, pero no se descarga todo al abrir la página. La primera carga de un tramo aún depende de la conexión. No se garantiza velocidad instantánea en todos los equipos.
En navegadores sin MediaSource compatible se usa un Blob completo como respaldo; allí la primera espera será mayor. Las carpetas public/media/stream deben conservarse completas: los .m4s no son videos independientes.

## Verificación
VERIFICACION-VIDEOS.json registra conteos de fotogramas, fotogramas clave, resoluciones y errores de decodificación. Inicio y visor son all-I. Se verificó la compilación y la reproducción en Chrome de escritorio. Conviene revisar Safari/iPhone y Android reales antes de lanzar a producción.

Se mantienen todas las secciones y sus fuentes. Los puntos RA son editoriales, no reconocimiento automático. El aplicativo y acceso administrador conservan el alcance del proyecto anterior.
