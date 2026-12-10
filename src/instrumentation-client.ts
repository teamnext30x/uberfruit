// PostHog: el "contador" de Uberfruit. Cuenta visitas y clics, y graba sesiones (session replay).
// Privacidad: los campos que escriben, los nombres, correos y WhatsApp salen tapados en las grabaciones.
import posthog from "posthog-js";

const clave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (clave) {
  try {
    posthog.init(clave, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
      defaults: "2026-08-30",
      person_profiles: "identified_only",
      session_recording: {
        maskAllInputs: true, // todo lo que escriben en formularios sale como ****
      },
    });
  } catch {
    // Si PostHog falla, la app sigue funcionando normal.
  }
}
