---
name: capa-3-datos
description: Capa 3 del Vacacional NEXT Nivel 2. Conecta Supabase para que el producto guarde y muestre información real, y que cada usuario vea lo suyo. Úsala cuando escriba /capa-3-datos.
disable-model-invocation: true
---

# Capa 3 · Datos reales (Supabase)

**Entregable mínimo:** una función que guarda y muestra datos reales, funcionando en la versión publicada.
**Extra:** una segunda función (editar o borrar, o una segunda tabla).

Explícalo así: "Supabase es la memoria de tu producto: guarda la información para que no se pierda cuando recargas la página."

## 1. Revisa que todo esté listo

- La Capa 2 debe estar lista (login funcionando), porque cada dato se guarda a nombre de quien inició sesión. Si no, sugiere `/capa-2-cuentas`.
- Lee en `FICHA.md` qué información guarda el producto y qué ve cada usuario.
- Pregunta si ya tiene su cuenta de Supabase (viene en la guía de setup).

## 2. Elige el camino

- **Mínimo (recomendado):** una tabla con la información principal de la ficha (por ejemplo `pedidos`, `reservas`, `publicaciones`), un formulario para crear y una lista para ver lo que guardó cada usuario.
- **Completo:** además, editar y borrar, o una segunda tabla relacionada.

## 3. Construye

- Crea el proyecto y la tabla en Supabase. Si el MCP de Supabase está conectado, úsalo; si no, guíalo en el panel de Supabase paso a paso.
- Diseña la tabla desde la ficha, con pocas columnas, e incluye una columna `user_id` (texto) con el id del usuario de WorkOS.
- Seguridad, en este orden:
  - Activa RLS (seguridad por filas) en la tabla y no crees políticas públicas, para que nadie pueda leerla desde el navegador.
  - Lee y escribe solo desde el servidor (Server Actions o rutas de API de Next.js) con la clave secreta de Supabase, y filtra siempre por el `user_id` de la sesión de WorkOS.
  - La clave secreta va en variables de entorno sin `NEXT_PUBLIC_` (`SUPABASE_URL`, `SUPABASE_SECRET_KEY` o el nombre que indique la versión actual de Supabase). Nunca en el código.
- Revisa la documentación actual del cliente de Supabase para JavaScript antes de escribir el código.
- Prueba en local con `npm run dev`.

## 4. Publica

1. Guíalo para poner las variables de Supabase en Vercel.
2. `npm run build`, commit y push.
3. Pídele que cree un dato desde su link publicado, recargue la página y vea que sigue ahí.

## 5. Verifica el entregable

- Guarda y muestra datos reales en el link publicado, y cada usuario ve solo lo suyo.
- Marca la Capa 3 como lista en `PROGRESO.md` y guarda en GitHub.
- Siguiente: `/capa-4-metricas` (o `/capa-5-voz` si ya hizo la 4).
