# rutina

Rutina de hipertrofia de 4 días y app para registrar el progreso (pesas, carrera y natación), con plan de vacaciones de 6 semanas.

## Contenido

| Ruta | Qué es |
|---|---|
| `app.html` | La app de progreso (versión artifact de Claude, guarda en la base de datos del artifact). |
| `pwa/` | La misma app como PWA para iPhone: funciona sin internet y guarda en el teléfono. Ver `pwa/LEEME.md` para publicarla en GitHub Pages e instalarla. |
| `pdf.html` | Fuente del PDF de la rutina. |
| `Rutina_Hipertrofia_4_Dias.pdf` | La rutina en PDF. |
| `widget/` | Widget de iPhone "Entreno de hoy" (`widget.js`, `widget.json`). |
| `tools/` | Scripts para regenerar la PWA y el PDF. |

## Regenerar

PWA desde `app.html` (después sube la versión en `pwa/sw.js`, por ejemplo `progreso-v9`, para que el iPhone tome los cambios):

```bash
python3 tools/mkpwa.py
```

PDF desde `pdf.html` (necesita Node y Playwright con Chromium):

```bash
node tools/mkpdf.js
```
