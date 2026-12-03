## Prompt del coding agent · Botón "Crear mi cuenta"

**P · Persona:** Actúa como un diseñador y desarrollador web de apps sencillas para gente del campo y pequeños comercios.

**I · Instrucciones:**
1. En el encabezado de la landing (`src/app/page.tsx`), agrega un botón **"Crear mi cuenta"** con el color verde de la marca (#2E7D32) y letra blanca, al lado del botón "Cómo funciona".
2. En la portada, cambia el texto del botón principal a **"Crear mi cuenta gratis"** (el texto vive en `src/content/producto.ts`, en `botonPrincipal`).
3. Los dos botones llevan a una sección nueva con id `crear-cuenta`, al final de la página, antes del pie de página.
4. Esa sección es una tarjeta con fondo verde suave, el título **"¡Muy pronto podrás crear tu cuenta con Google!"** y el texto: *"Con tu cuenta vas a poder publicar tu fruta y avisar cuando algo te interese. Estamos terminando los últimos detalles."* Guarda esos textos en `src/content/producto.ts`.

**D · Destinatario:** Campesinos, agricultores, distribuidores y tiendas de barrio que entran por primera vez a Uberfruit, muchas veces desde el celular.

**L · Límites:**
- No conectes todavía ningún inicio de sesión real: eso se hace en la Capa 2 con WorkOS.
- No cambies los textos de "Cómo funciona" ni de "Por qué usarlo", ni los colores de la marca.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular (en pantallas pequeñas los botones del encabezado no se deben amontonar).

**E · Estructura y cómo sabremos que quedó:**
- En https://uberfruit.vercel.app se ve el botón verde "Crear mi cuenta" arriba y "Crear mi cuenta gratis" en la portada.
- Al tocar cualquiera de los dos, la página baja hasta la tarjeta "¡Muy pronto podrás crear tu cuenta con Google!".
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
