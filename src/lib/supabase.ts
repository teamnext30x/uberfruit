// La "memoria" de Uberfruit: conexión con Supabase.
// Solo se usa en el servidor, con la clave secreta (nunca llega al navegador).
import { createClient } from "@supabase/supabase-js";

export type Publicacion = {
  id: number;
  user_id: string;
  fruta: string;
  kilos: number;
  precio_kilo: number;
  municipio: string;
  whatsapp: string;
  created_at: string;
};

export function supabaseServidor() {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SECRET_KEY en las variables de entorno.");
  }
  return createClient(url, clave, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
