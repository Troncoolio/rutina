# Progreso: app para iPhone (PWA)

App para registrar tus pesos de la rutina de hipertrofia de 4 días. Se instala en el iPhone y funciona sin internet.

## Archivos

```
index.html              la app completa
manifest.webmanifest    nombre, ícono y colores de la app
sw.js                   permite que funcione sin internet
icons/                  íconos para la pantalla de inicio
```

Sube los archivos tal como están y conserva la carpeta `icons`.

## 1. Publicar en GitHub Pages (gratis, se hace una sola vez)

1. Entra a https://github.com y crea una cuenta si no tienes.
2. Arriba a la derecha toca **+ → New repository**.
   - Nombre: `progreso` (o el que quieras).
   - Visibilidad: **Public**. GitHub Pages gratis requiere repositorio público. Tus datos **no** se suben: viven solo en tu iPhone.
   - Toca **Create repository**.
3. En el repositorio toca **Add file → Upload files** y arrastra todo el contenido de esta carpeta: `index.html`, `manifest.webmanifest`, `sw.js` y la carpeta `icons`. Toca **Commit changes**.
4. Ve a **Settings → Pages**.
   - En *Source* elige **Deploy from a branch**.
   - En *Branch* elige **main** y la carpeta **/ (root)**, y toca **Save**.
5. Espera 1 o 2 minutos. Arriba aparecerá la dirección, algo como:
   `https://TU-USUARIO.github.io/progreso/`

Si usas la app de GitHub en el teléfono, también puedes subir los archivos desde una computadora. Es más cómodo.

## 2. Instalar en el iPhone

1. Abre la dirección en **Safari**. Tiene que ser Safari, no Chrome.
2. Toca **Compartir** (el cuadrado con la flecha) → **Agregar a pantalla de inicio** → **Agregar**.
3. Abre la app desde el ícono **Progreso**. Se abre en pantalla completa, como una app normal.

Desde ese momento funciona **sin internet**, en el gimnasio o en modo avión.

## 3. Pasar tus datos de la versión de Claude

1. En la versión web (claude.ai), ve a **Historial**, elige la persona y toca **Descargar CSV**. Repite con cada persona.
2. En la app del iPhone, ve a **Historial → Respaldo → Importar…** y elige el CSV. Las personas se crean solas.

## 4. Respaldos (importante)

- Los datos viven **solo en ese iPhone**. Si borras el ícono de la app, se borran sus datos.
- Cada semana o dos, ve a **Historial → Exportar respaldo** y guárdalo en **Archivos / iCloud Drive**.
- Para recuperar o pasar los datos a otro teléfono, usa **Importar…** con ese archivo `.json`.
- **Descargar CSV** te da los datos de una persona para analizarlos en Excel, Numbers o Google Sheets.

## 5. Actualizar la app más adelante

Si te paso una versión nueva de `index.html`:

1. Súbela al repositorio para reemplazar la anterior (**Add file → Upload files**).
2. En `sw.js` cambia `progreso-v1` por `progreso-v2`, luego `v3`, y así cada vez. Esto obliga al iPhone a descargar la versión nueva.
3. Abre la app con internet y luego ciérrala y ábrela otra vez.

Tus datos no se pierden al actualizar.

## Qué incluye

- Varias personas, cada una con su color. El borrador de cada una se conserva al cambiar entre perfiles.
- Los 21 ejercicios de la rutina, con series, rangos, RIR y descanso.
- Aviso de doble progresión: "Sube carga" o "Mantén carga".
- Temporizador de descanso con pitidos al terminar.
- Gráficas de 1RM estimado (con comparación entre personas), peso corporal y tonelaje semanal.
- Exportar e importar respaldo, y exportar CSV.
