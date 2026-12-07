# Taquería Guadalajara — sitio web de demostración

Sitio web de una página para **Taquería Guadalajara** (1301 S Crane Ave, Odessa, TX 79763), pensado para presentarlo al gerente como propuesta.

## Archivos

```
taqueria-guadalajara/
├── index.html        → Sitio de demostración
├── styles.css        → Estilos del sitio
├── script.js         → Menú, horario automático y navegación
├── propuesta.html    → Documento de propuesta para el gerente (imprimible)
├── img/              → Fotos de referencia
└── README.md
```

## Cómo verlo

1. Abre `index.html` con doble clic (funciona sin servidor).
2. Para la propuesta, abre `propuesta.html` o usa el enlace del pie de página del sitio.
3. La propuesta tiene un botón **Imprimir / PDF** para guardarla o enviarla.

> Recomendado para la reunión: abrir el sitio en el celular además de la computadora, porque el diseño está pensado primero para móvil.

## Qué incluye el sitio

- Portada con foto, calificaciones y llamados a la acción.
- Sección de platillos favoritos.
- Historia del negocio y servicios.
- **Menú completo** con 10 categorías y filtros interactivos.
- **Horario inteligente**: calcula “Abierto/Cerrado” con la hora de Odessa (America/Chicago) y resalta el día actual. Martes = cerrado.
- Reseñas reales de clientes y calificaciones de Google, Yelp y Restaurantji.
- Ubicación con mapa de Google, botón de llamada, instrucciones y enlace a DoorDash.
- Diseño responsive, animaciones suaves y respeto por `prefers-reduced-motion`.
- Datos estructurados Schema.org (Restaurant) para SEO local.

## Datos que hay que confirmar antes de publicar

El contenido se recopiló de fuentes públicas (Google, Yelp, Restaurantji, MenuTuff y redes del restaurante). **No publiques sin validar:**

- [ ] Precios del menú (pueden haber cambiado).
- [ ] Horario oficial, incluido el martes cerrado y horarios de temporada.
- [ ] Enlaces de Facebook, Instagram y DoorDash.
- [ ] Fotos: las actuales son de referencia; reemplazar por fotos originales del restaurante.
- [ ] Teléfono y dirección.
- [ ] Nombre y datos de contacto del responsable de la propuesta en `propuesta.html` (busca `[Tu nombre]`).

## Cómo actualizar el menú

Todo el menú vive en `script.js`, en el arreglo `MENU`. Cada platillo es una línea:

```js
{ n: "Pastor", p: "14.66", badge: true, d: "Cerdo marinado con piña, cebolla y cilantro." }
```

- `n` = nombre
- `p` = precio (sin el signo `$`)
- `badge: true` = muestra la etiqueta “Popular”
- `d` = descripción (opcional)

## Cómo actualizar el horario

En `script.js`, objeto `HOURS` (minutos desde medianoche):

```js
const HOURS = {
  0: { open: 8 * 60, close: 22 * 60 }, // Domingo
  2: null,                             // Martes cerrado
  ...
};
```

## Publicarlo (cuando el restaurante lo apruebe)

Opciones sencillas:

- **Netlify Drop**: arrastrar la carpeta en <https://app.netlify.com/drop>.
- **GitHub Pages**: subir el contenido a un repositorio y activar Pages.
- **Hosting tradicional**: subir los archivos por FTP al dominio del restaurante.

Sugerencia de dominio: `taqueriaguadalajaraodessa.com` o similar.

## Notas de diseño

- Paleta: terracota, crema, mostaza y verde.
- Tipografías: Fraunces (títulos), DM Sans (texto), Caveat (detalles).
- Sin dependencias ni frameworks: solo HTML, CSS y JavaScript.
- Las fuentes se cargan desde Google Fonts; si no hay internet, el sitio usa fuentes del sistema.

## Licencia de contenido

El código es de libre uso para el restaurante. Las fotos provienen de listados públicos y deben sustituirse por material propio antes de un lanzamiento oficial.
