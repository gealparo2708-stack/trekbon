# Cataratas · El descenso
Primera prueba React + Vite + GSAP ScrollTrigger. No es todavía el portal turístico completo.

## Ejecutar
npm install
npm run dev

## Compilar
npm run build

El resultado está en dist/. Video de Pixabay 152485 proporcionado por el usuario. Origen: https://pixabay.com/videos/waterfall-cascade-river-cliff-152485/ . Ubicación no confirmada: no atribuir a Bongará. Licencia: https://pixabay.com/service/license-summary/ . Salpicadura añadida mediante CSS, no grabación del impacto sobre la cámara.

Versiones de video: escritorio 1920×1080; móvil 960×540. Fotogramas clave cada 12 frames para facilitar búsqueda temporal. Se selecciona un solo archivo según ancho inicial. Incluye portada, reproducción ligada al scroll, recorrido automático, pausa, repetición y adaptación a movimiento reducido.

Validación: compilación y comprobación visual en navegador de escritorio. Pendiente prueba en dispositivos móviles reales y redes lentas.

Corrección de sincronización: video all-intra (cada frame independiente), precarga completa mediante Blob y búsqueda al último destino al completar seeked. Posición calculada desde la geometría visible, sin interpolación temporal. Prueba en navegador: scroll 41,67 % -> 8,410823 s; 62,5 % -> 12,616235 s, coincidentes con el tiempo esperado. El video requiere terminar su descarga inicial; la portada permanece visible durante la carga.

## Destinos en espiral
Sección de 3 paradas con proyección CSS 3D y corriente/fuentes procedurales en Canvas 2D. El scroll determina directamente ángulo y altura. Animación limitada a sección visible y 30 fps. Vista sin movimiento y fichas accesibles con dialog nativo. Gocta: Tanakochan; Yumbilla: Ozesama; ambas CC BY-SA 4.0, convertidas a WebP (misma licencia para imágenes derivadas). Chinata tiene información oficial y marcador explícito de fotografía pendiente: el endpoint de foto de MINCETUR devolvió un documento Word, no imagen. No se sustituyó por otra catarata.


## Maqueta 3D ilustrativa
Sección `#inmersivo`: Three.js cargado al acercarse, isla procedural con agua y ondas animadas, giro con scroll, OrbitControls para arrastrar, zoom, restablecer y pausa. Tres puntos informativos. Respeta movimiento reducido, pausa fuera de pantalla y limita el render a 30 fps. No representa una catarata real y todavía no implementa RA con cámara. Respaldo SVG si WebGL no está disponible. Build validado; navegador remoto sin WebGL, por lo que la escena interactiva requiere validación adicional en un dispositivo compatible.

## Visor cinematográfico (sustituye la maqueta)
Video aportado por el usuario, 25.2 s y tres escenarios. Versiones 1440 y 854 px, H.264 all-intra para búsqueda por scroll. Carga diferida, portada WebP, indicadores guiados con coordenadas interpoladas y adaptación al recorte. Tres capítulos, fichas, reproducción manual y vista limpia. El scroll tiene prioridad y pausa la reproducción automática. No utiliza cámara ni reconocimiento automático. No se atribuye el video a un destino específico. Build comprobado; revisión en navegador bloqueada por el entorno en esta actualización.

## Mapa de Bongará
Contorno provincial ID 0103 obtenido de Cartografia/Limites/MapServer/1 de Osinergmin, simplificado a 310 vértices. Proyección local con corrección de longitud por latitud. Volumen extruido visual (sin datos de elevación), render por Canvas 2D de geometría proyectada en 3D; funciona sin WebGL. Partículas deterministas interpoladas con scroll reversible, vista superior, giro y zoom. Cuatro puntos referenciales: Gocta, Yumbilla, Chinata, Pabellón, con fuentes de coordenadas enlazadas e información MINCETUR. Los cuatro puntos fueron comprobados dentro del polígono. No se trazan rutas ni se inventan ubicaciones adicionales. Respeta movimiento reducido y dibuja al cambiar la vista. Build validado; sin revisión visual en navegador en esta actualización.

## Idiomas ES / EN / PT
Sección #idiomas con globo vectorial decorativo, órbitas vinculadas al scroll, saludos al pasar el cursor o enfocar, banderas y botones nativos. Traducciones locales para textos, fichas, controles y etiquetas accesibles de las secciones existentes. Sin servicios externos ni recargas para cambiar idioma. Preferencia localStorage, idioma del documento, estado aria-pressed y aviso aria-live. Las fuentes externas mantienen su idioma original. Verificado en navegador: cambios ES→EN→PT; tests de traducción, persistencia, restauración y rechazo de códigos inválidos. Se mantiene el estado de video y selección al traducir.

## Earth Experience: integración del código aportado
Reemplaza el globo vectorial de idiomas por una esfera texturizada con iluminación Phong, relieve y halo atmosférico, adaptada del HTML Earth Engine aportado por el usuario. Texturas earth-blue-marble, earth-topology y earth-water descargadas del ejemplo de three-globe y optimizadas a WebP. earth-clouds del ejemplo devuelve 404 y no se solicita en la web. Créditos en la sección. Escena artística de dos galaxias espirales, estrellas y dos agujeros negros. El giro usa progreso geométrico de la sección, no acumulación de wheel; al subir revierte y al detenerse no deriva. WebGL se carga al acercarse; respaldo Canvas proyecta la misma textura sobre una esfera sombreada cuando WebGL no está disponible. No contiene las rutas o mediciones sin verificar del ejemplo. Traducción global y persistencia ES/EN/PT conservadas. Verificado en navegador: Tierra visible, giro al bajar, reversa al subir y cambio al inglés. El navegador remoto usa el respaldo Canvas; render WebGL pendiente de validación en equipo compatible.

## App expedition / Android & iOS
- Adapted the supplied “Abismo de Cristal” particle descent as a section-scoped, deterministic Canvas effect: falling water, impact spray, expanding pool rings, reversible on scroll. Lower particle count and no idle RAF loop; reduced-motion alternative.
- CSS perspective floating phone, real Gocta photo, local 3×3 OpenStreetMap tile patch (z14, x4645–4647, y8466–8468; © OpenStreetMap contributors). Gocta marker projected using Web Mercator at the same referential coordinates as the existing map. Map pan is a visual preview, not a GPS track. External recorded Cocachimba–Gocta trail: https://www.wikiloc.com/hiking-trails/cocachimba-gocta-194979995 . Exact trail geometry was not obtainable; no invented track is drawn.
- User confirmed apps are not yet published. Both platforms explicitly marked Coming soon; QR SVGs encode this existing private site's destinations with platform query strings, not fictitious store downloads. Visitors must have access to this private Site. Replace QR payload and link together once official store URLs exist.
- ES/EN/PT localized section, keyboard-operable skip/restart, QR links also clickable, local QR generation with Python qrcode. Mobile CSS and reduced-motion layout included.

## Replacement immersive video
User-supplied realidad aumentada.mp4: 1920×1080, 30fps, 14.7s, 35,028,865 bytes. Replaced visor with versioned H.264 faststart sources, no audio, fixed 6-frame GOP (0.2s), no B-frames. Desktop 1080p CRF24: 15,499,491 bytes; mobile 960×540 CRF25: 5,687,738 bytes. Progressive native loading near the section replaces full fetch/blob blocking. Mobile, Save-Data and 2g choose lightweight source. Scroll updates coalesced by RAF; only one seek outstanding; latest target wins. Timeline corrected from 25.16s to 14.6667s; chapters at 0,7.2,9.7s. New poster. Embedded video HUD retained, additional page overlay optional. Browser desktop verified readyState4, 14.7s duration, scroll forward and reverse. Mobile-device/slow-network performance not benchmarked.

### Visor seek reliability correction
Replaced remote progressive seeking with the same fetch-to-Blob memory strategy used by the working hero. Prefetch starts once the hero has loaded, when destinations approach, or immediately on direct entry into the visor. All frames are keyframes (g=1), 1280×720 desktop / 854×480 mobile, to prioritize responsive reverse seeking. Metadata-ready seeks (readyState>=1) avoid waiting for decoded data at an unloaded target. Automatic playback is excluded from scroll synchronization. Abort, events and Blob URLs are cleaned on unmount. This supersedes the previous progressive-loading note.

## Nuevas secciones
Portal circular reversible con scroll y video local comprimido de Laxapana (referencia identificada), día ilustrativo, planificador descargable, relatos editoriales, sonido sintetizado voluntario y cierre visual. Fuente del planificador: MINCETUR ficha 2191; mapa esquemático, no GPS. Entrevistas reales pendientes. Ayuda local guiada. Inicio de sesión de plataforma; panel de gestión pendiente.
Validación: build Vite correcto e interacción de opciones, descarga, ayuda, modal de administrador y audio comprobadas en navegador.
