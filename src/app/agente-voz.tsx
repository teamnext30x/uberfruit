// Botón flotante del agente de voz de Uberfruit (ElevenLabs).
// El id del agente es público: va en NEXT_PUBLIC_ELEVENLABS_AGENT_ID.
import { createElement } from "react";
import Script from "next/script";

export function AgenteVoz() {
  const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;
  if (!agentId) return null;

  return (
    // ph-no-capture: las conversaciones no salen en las grabaciones de PostHog.
    <div className="ph-no-capture">
      {createElement("elevenlabs-convai", { "agent-id": agentId })}
      <Script src="https://elevenlabs.io/convai-widget/index.js" strategy="afterInteractive" />
    </div>
  );
}
