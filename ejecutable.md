# TREKBON · cómo ejecutar

**Instalar dependencias (una vez):**

pnpm install

**Frontend (sitio multipágina):**

pnpm dev

Páginas: `/` (Inicio), `/cataratas.html`, `/mapa.html`, `/naturaleza.html`, `/planifica.html`.

**Backend del panel administrador (Supabase, sin cambios):**

node --env-file=.\.env.bongara.local .\scripts\dev-admin.mjs

(o `pnpm dev:admin`). El panel está en `/admin/index.html`; Vite redirige `/api/bongara` al puerto 8787.

**Producción:**

pnpm build  → carpeta `dist/` (≈5 MB). El panel se copia tal cual desde `public/admin`.

## Estructura nueva

- `index.html`, `cataratas.html`, `mapa.html`, `naturaleza.html`, `planifica.html`: una etapa del recorrido cada una.
- `src/site/layout.js`: cabecera, pie y enlace "Siguiente etapa" compartidos.
- `src/site/data.js`: contenido de cataratas y especies.
- `public/seq/descenso` y `public/seq/vuelo`: fotogramas WebP de los videos originales (portada y Cataratas). `src/scenes/sequence.js` los reproduce con el scroll y el cursor.
- `src/scenes/map3d.js`: mapa 3D de Bongará.
- `public/admin/`: panel (app.js, admin.css). La capa de API es la misma que antes.
- `backend/`: sin cambios.
- `_legacy/`: proyecto anterior (React, videos, panel viejo). No se usa ni se publica; puedes borrarlo para liberar ~730 MB.

## Descarga de la app

Cuando la app esté publicada, edita `app` al final de `src/site/data.js` y pega el enlace de Google Play y del App Store (o la ruta a un APK puesto en `public/`, por ejemplo `/app/trekbon.apk`). El sitio genera el código QR y activa el botón automáticamente; mientras el enlace esté vacío muestra "Próximamente". La sección está en `/planifica.html#app`.
