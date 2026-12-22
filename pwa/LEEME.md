# Progreso: app para iPhone (PWA)

App para registrar tus pesos de la rutina de hipertrofia de 4 días. Se instala en el iPhone y funciona sin internet.

## Archivos

```
index.html              la app completa
manifest.webmanifest    nombre, ícono y colores de la app
sw.js                   permite que funcione sin internet
icons/                  íconos para la pantalla de inicio
```

## 1. Publicar en GitHub Pages (se hace una sola vez)

Esta carpeta vive en el repositorio `Troncoolio/rutina`, que ya trae un workflow (`.github/workflows/pages.yml`) que la publica sola en cada cambio.

1. En GitHub abre el repositorio y ve a **Settings → Pages**.
2. En *Build and deployment → Source* elige **GitHub Actions**.
3. Ve a la pestaña **Actions**, abre **Publicar PWA** y toca **Run workflow** (solo la primera vez; después corre solo).
4. Espera 1 o 2 minutos. La app queda en:
   `https://troncoolio.github.io/rutina/`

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
