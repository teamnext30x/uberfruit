// Página privada: solo se ve con la sesión iniciada. Si no, WorkOS manda a la persona a iniciar sesión.
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { connection } from "next/server";
import { producto } from "@/content/producto";
import { supabaseServidor, type Publicacion } from "@/lib/supabase";
import { publicarFruta, borrarPublicacion } from "./acciones";

// Página privada: revisa la sesión en cada visita.
export const instant = false;

const avisos: Record<string, { texto: string; ok: boolean }> = {
  publicada: { texto: "¡Listo! Tu fruta ya está publicada 🎉", ok: true },
  revisa: { texto: "Revisa los datos: todos los campos son obligatorios.", ok: false },
  error: { texto: "No pudimos guardar tu fruta. Intenta de nuevo.", ok: false },
};

const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

export default async function MiCuenta({ searchParams }: { searchParams: Promise<{ aviso?: string }> }) {
  await connection(); // se arma en cada visita, con la sesión de quien entra
  const { user } = await withAuth({ ensureSignedIn: true });
  const { aviso } = await searchParams;
  const { principal, secundario } = producto.colores;
  const nombre = user.firstName || user.email.split("@")[0];

  // Solo las publicaciones de quien inició sesión.
  const { data } = await supabaseServidor()
    .from("publicaciones")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  const misPublicaciones = (data ?? []) as Publicacion[];
  const mensaje = aviso ? avisos[aviso] : undefined;

  async function cerrarSesion() {
    "use server";
    const inicio = new URL(process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI ?? "http://localhost:3000").origin;
    await signOut({ returnTo: inicio + "/" });
  }

  const campo = "w-full rounded-xl border border-border bg-white px-4 py-3 text-base outline-none focus:border-[#2E7D32]";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="text-xl font-bold tracking-tight" style={{ color: principal }}>
          🍊 {producto.nombre}
        </a>
        <form action={cerrarSesion}>
          <button
            type="submit"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-muted transition hover:text-foreground"
          >
            Cerrar sesión
          </button>
        </form>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-12">
        <h1 className="ph-mask mb-3 text-3xl font-extrabold md:text-4xl">¡Hola, {nombre}! 👋</h1>
        <p className="mb-8 text-lg text-muted">
          Esta es tu cuenta de Uberfruit. Publica tu fruta y mira lo que tienes a la venta.
        </p>

        {mensaje && (
          <p
            className="mb-6 rounded-xl px-4 py-3 font-semibold"
            style={{ background: mensaje.ok ? "#e8f5e9" : "#fff3e0", color: mensaje.ok ? principal : "#b45309" }}
          >
            {mensaje.texto}
          </p>
        )}

        {/* Publicar fruta */}
        <section className="mb-10 rounded-2xl border border-border bg-card p-7">
          <h2 className="mb-5 text-xl font-semibold" style={{ color: principal }}>
            🍍 Publicar mi fruta
          </h2>
          <form action={publicarFruta} className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Fruta
              <input name="fruta" required maxLength={60} placeholder="Ej: Mango tommy" className={campo} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Municipio
              <input name="municipio" required maxLength={80} placeholder="Ej: Fusagasugá" className={campo} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Kilos disponibles
              <input name="kilos" type="number" required min={1} step="any" placeholder="Ej: 200" className={campo} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Precio por kilo (COP)
              <input name="precio_kilo" type="number" required min={0} step="any" placeholder="Ej: 3500" className={campo} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold md:col-span-2">
              WhatsApp para que te contacten
              <input name="whatsapp" type="tel" required minLength={7} maxLength={20} placeholder="Ej: 3001234567" className={campo} />
            </label>
            <button
              type="submit"
              className="rounded-full px-8 py-3 text-lg font-bold text-white transition hover:opacity-90 md:col-span-2"
              style={{ background: `linear-gradient(90deg, ${principal}, ${secundario})` }}
            >
              Publicar
            </button>
          </form>
        </section>

        {/* Mis publicaciones */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-semibold" style={{ color: principal }}>
            🧺 Mis publicaciones ({misPublicaciones.length})
          </h2>
          {misPublicaciones.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-7 text-muted">
              Todavía no has publicado fruta. ¡Usa el formulario de arriba!
            </p>
          ) : (
            <ul className="grid gap-4">
              {misPublicaciones.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
                  <div>
                    <p className="text-lg font-bold">{p.fruta}</p>
                    <p className="text-muted">
                      {Number(p.kilos)} kg · {pesos.format(Number(p.precio_kilo))}/kg · 📍 {p.municipio}
                    </p>
                  </div>
                  <form action={borrarPublicacion}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-muted hover:text-foreground">
                      Quitar
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="rounded-2xl border border-border bg-card p-7">
          <span className="mb-3 block text-3xl">🙋</span>
          <h2 className="mb-2 text-xl font-semibold" style={{ color: secundario }}>
            Mis solicitudes
          </h2>
          <p className="text-muted">Muy pronto verás aquí las frutas a las que les diste &quot;Me interesa&quot;.</p>
        </div>

        <p className="ph-no-capture mt-10 text-sm text-muted">Entraste como {user.email}</p>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
