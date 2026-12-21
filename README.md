# Web de HGA (hgaformacion.es)

Web informativa de HGA Formación (Aracena) y HGA Andévalo (Calañas). HTML estático, sin base de datos, sin cookies y sin dependencias.

## Cambiar contenido

Todo lo que cambia a menudo está en la carpeta `datos/`. Se puede editar desde GitHub (abrir el archivo → lápiz → *Commit changes*). Vercel publica el cambio solo, en un minuto.

| Qué | Archivo |
|---|---|
| Fechas de cursos | `datos/convocatorias.json` |
| Cursos y precios | `datos/cursos.json` |
| Teléfonos, direcciones, correos y horarios | `datos/centros.json` |

### Añadir una convocatoria

En `datos/convocatorias.json`, se escribe dentro de los corchetes de `"convocatorias"`:

```json
"convocatorias": [
  {
    "curso": "CAP de renovación",
    "centro": "aracena",
    "inicio": "2027-02-15",
    "duracion": "35 horas",
    "horario": "Viernes tarde y sábados",
    "nota": "Plazas limitadas"
  }
],
```

- `centro`: `aracena` o `calanas`. `inicio`: año-mes-día. `duracion`, `horario` y `nota` son opcionales.
- Entre una convocatoria y la siguiente va una coma.
- Cuando pasa la fecha de inicio, desaparece sola. Si no queda ninguna, sale el mensaje «consúltanos las próximas fechas».

### Poner el horario de un centro

En `datos/centros.json`, rellenar `"horario"`. Por ejemplo: `"Lunes a viernes, de 9:30 a 13:30 y de 17:00 a 20:00"`. Vacío, sale un texto genérico.

## Estructura

- `src/paginas.mjs`: textos de cada página. `src/legales.mjs`: páginas legales. `src/plantilla.mjs`: cabecera, pie y datos para Google.
- `src/estilos.css`: diseño, con los colores del kit de marca al principio.
- `src/estatico/img/cabecera-*`: la foto del coche de la portada (la versión `movil` es un recorte).
- `src/estatico/`: logos, fotos, mapas y tipografías.
- `vercel.json`: redirecciones 301 desde la web antigua y cabeceras de seguridad.

Para verla en el ordenador: `node build.mjs` genera la carpeta `public/`.

## Reglas del cliente

- Los dos centros llevan siempre el mismo protagonismo.
- El CAP se anuncia sin mencionar otras modalidades que la de los centros.
- Se escribe «conductor profesional», no «camionero».

## Tipografías y licencias

El kit pide Gadugi y Lucida Sans, que son de pago para uso web. La web usa las del equipo si las tiene instaladas (Windows) y, si no, Selawik (de Microsoft, gemela de Gadugi) y Figtree cursiva (incluida en el kit), ambas con licencia libre OFL. Mapas: © OpenStreetMap (ODbL). Fotos de trabajadoras: Unsplash (uso comercial permitido), salvo la del camión de mina, que es la de la campaña de Calañas.
