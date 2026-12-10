"use server";
// Acciones que corren en el servidor: guardar y borrar fruta a nombre de quien inició sesión.
import { withAuth } from "@workos-inc/authkit-nextjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { supabaseServidor } from "@/lib/supabase";
import { contarEvento } from "@/lib/posthog-servidor";

export async function publicarFruta(formData: FormData) {
  const { user } = await withAuth({ ensureSignedIn: true });

  const fruta = String(formData.get("fruta") ?? "").trim().slice(0, 60);
  const municipio = String(formData.get("municipio") ?? "").trim().slice(0, 80);
  const whatsapp = String(formData.get("whatsapp") ?? "").replace(/[^\d+]/g, "").slice(0, 20);
  const kilos = Number(formData.get("kilos"));
  const precio_kilo = Number(formData.get("precio_kilo"));

  if (!fruta || !municipio || whatsapp.length < 7 || !(kilos > 0) || !(precio_kilo >= 0)) {
    redirect("/mi-cuenta?aviso=revisa");
  }

  const { error } = await supabaseServidor()
    .from("publicaciones")
    .insert({ user_id: user.id, fruta, kilos, precio_kilo, municipio, whatsapp });

  if (error) redirect("/mi-cuenta?aviso=error");

  // Suma 1 al contador "fruta_publicada" en PostHog (después de responder, para no hacer esperar).
  after(() => contarEvento(user.id, "fruta_publicada", { fruta: fruta.toLowerCase() }));

  revalidatePath("/");
  revalidatePath("/mi-cuenta");
  redirect("/mi-cuenta?aviso=publicada");
}

export async function borrarPublicacion(formData: FormData) {
  const { user } = await withAuth({ ensureSignedIn: true });
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;

  // Solo borra si la publicación es de quien inició sesión.
  await supabaseServidor().from("publicaciones").delete().eq("id", id).eq("user_id", user.id);

  revalidatePath("/");
  revalidatePath("/mi-cuenta");
}
