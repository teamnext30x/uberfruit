# Ficha del producto: Uberfruit

## La frase
Uberfruit es un mercado de frutas en línea para agricultores, campesinos, distribuidores y tiendas de barrio que conecta a quien vende fruta con quien la quiere comprar.

## El problema
A los campesinos se les dificulta vender las frutas que cultivan, y muchos distribuidores no encuentran buenos proveedores de fruta.

## Para quién es
- **Quien vende:** agricultores y campesinos (y cualquiera con fruta para vender).
- **Quien compra:** distribuidores y tiendas de barrio.
- Una misma persona puede vender y comprar.

## La acción principal (función estrella del MVP)
El vendedor **publica su fruta** (qué fruta, cuántos kilos, precio por kilo, municipio o ciudad y WhatsApp de contacto). El comprador ve la lista y toca **"Me interesa"** (cuántos kilos quiere y un mensaje corto). El vendedor recibe la solicitud y se ponen de acuerdo por WhatsApp. No hay pagos dentro de la app.

## Pantallas (del boceto)
1. Lo que ve alguien al entrar: la landing de Uberfruit y la lista de frutas disponibles (se puede ver sin cuenta).
2. La acción principal: publicar fruta o tocar "Me interesa" en una publicación (con cuenta).
3. Qué pasa después: "Mis publicaciones" con las solicitudes recibidas, y "Mis solicitudes" con las frutas a las que le diste "Me interesa".

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** cuenta qué es Uberfruit, el problema que resuelve, cómo funciona en 3 pasos y lleva a ver las frutas o a publicar.
- **Cuentas (WorkOS):** se entra con Google. Una sola cuenta para vender y comprar. Sin cuenta solo se puede ver la lista.
- **Datos (Supabase):** se guardan las publicaciones (fruta, kilos, precio por kilo, municipio, WhatsApp) y las solicitudes de "Me interesa" (quién, por cuál fruta, kilos, mensaje). Todos ven la lista; cada vendedor ve sus publicaciones y las solicitudes que recibió; cada comprador ve sus solicitudes.
- **Métricas (PostHog):** cuántas personas entran, cuántas frutas se publican y cuántas veces tocan "Me interesa".
- **Agente de voz (ElevenLabs):** responde las preguntas frecuentes de vendedores y compradores (ver abajo).

## Marca
- Nombre: Uberfruit (nota: "Uber" es marca de otra empresa; si se lanza en serio, conviene un nombre propio)
- Colores: principal #2E7D32 (verde hoja) · secundario #FF8F00 (naranja mandarina)
- Estilo: fresco, cercano y sencillo; fácil de entender para un campesino y pensado para celular.

## Ruta por capas
- Capa 1 · Landing: landing de Uberfruit con la frase, el problema, cómo funciona y botones para ver frutas y publicar.
- Capa 2 · Cuentas: entrar con Google para publicar y tocar "Me interesa".
- Capa 3 · Datos: publicar fruta, ver la lista, tocar "Me interesa", y las pantallas "Mis publicaciones" y "Mis solicitudes".
- Capa 4 · Métricas: medir visitas, publicaciones y "Me interesa".
- Capa 5 · Agente de voz: asistente que responde las 5 preguntas frecuentes.

## Qué sigue (fuera del MVP)
- Fotos de la fruta
- Pagos dentro de la app
- Domicilios y transporte de la cosecha
- Calificaciones de vendedores
- Buscar fruta por cercanía en un mapa

## Preguntas que responde el agente de voz
1. ¿Cómo publico mi fruta?
2. ¿Cómo compro o contacto a un vendedor?
3. ¿Uberfruit cobra algo? → No, es gratis.
4. ¿Uberfruit hace los domicilios? → No, el comprador y el vendedor se ponen de acuerdo por WhatsApp.
5. ¿Cómo sé si un vendedor es confiable?
