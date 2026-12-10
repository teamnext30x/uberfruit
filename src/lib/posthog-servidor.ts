// Contador desde el servidor: suma eventos propios (por ejemplo, "fruta_publicada").
// Solo enviamos el id interno del usuario, nunca correos ni nombres.
import { PostHog } from "posthog-node";

export async function contarEvento(idUsuario: string, evento: string, propiedades?: Record<string, unknown>) {
  const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!clave) return;
  const cliente = new PostHog(clave, {
    host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    flushAt: 1,
    flushInterval: 0,
  });
  try {
    await cliente.captureImmediate({ distinctId: idUsuario, event: evento, properties: propiedades });
  } catch {
    // Si PostHog falla, la publicación igual se guarda.
  } finally {
    await cliente.shutdown();
  }
}
