import { withAuth } from "@workos-inc/authkit-nextjs";
import { connection } from "next/server";
import { producto } from "@/content/producto";
import { supabaseServidor } from "@/lib/supabase";
import { AgenteVoz } from "./agente-voz";

const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

// Convierte el número en un link de WhatsApp (si es un celular colombiano sin indicativo, le agrega el 57).
function linkWhatsapp(numero: string) {
  const digitos = numero.replace(/\D/g, "");
  return `https://wa.me/${/^3\d{9}$/.test(digitos) ? "57" + digitos : digitos}`;
}

// La página revisa la sesión en cada visita, así que no se arma por adelantado.
export const instant = false;

export default async function Home() {
  const { principal, secundario } = producto.colores;
  const degradado = `linear-gradient(90deg, ${principal}, ${secundario})`;
  // Si la persona ya inició sesión, los botones la llevan a su cuenta.
  await connection();
  const { user } = await withAuth();
  const destino = user ? "/mi-cuenta" : "/sign-up";

  // Las últimas frutas publicadas (todos las ven). El WhatsApp solo se pide si hay sesión iniciada.
  const { data: frutas } = await supabaseServidor()
    .from("publicaciones")
    .select(user ? "id, fruta, kilos, precio_kilo, municipio, whatsapp" : "id, fruta, kilos, precio_kilo, municipio")
    .order("created_at", { ascending: false })
    .limit(24);
  const lista = (frutas ?? []) as unknown as {
    id: number;
    fruta: string;
    kilos: number;
    precio_kilo: number;
    municipio: string;
    whatsapp?: string;
  }[];

  return (
    <div
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-bold tracking-tight" style={{ color: principal }}>
          🍊 {producto.nombre}
        </span>
        <nav className="flex items-center gap-2">
          <a
            href="#como-funciona"
            className="hidden rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted transition hover:text-foreground sm:inline-block"
          >
            Cómo funciona
          </a>
          {!user && (
            <a
              href="/sign-in"
              className="px-2 py-2 text-sm font-semibold whitespace-nowrap text-muted transition hover:text-foreground"
            >
              {producto.botonEntrar}
            </a>
          )}
          <a
            href={destino}
            className="rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition hover:opacity-90 sm:px-5"
            style={{ background: principal }}
          >
            {user ? producto.botonMiCuenta : producto.botonCuenta}
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Portada */}
        <section className="flex flex-col items-start gap-8 py-20 md:py-28">
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {producto.titulo}
          </h1>
          <p className="max-w-2xl text-lg text-muted md:text-xl">{producto.subtitulo}</p>
          <a
            href={destino}
            className="rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.03]"
            style={{ background: degradado }}
          >
            {user ? "Ir a mi cuenta" : producto.botonPrincipal}
          </a>
        </section>

        {/* Frutas disponibles (datos reales de Supabase) */}
        <section id="frutas" className="scroll-mt-6 py-16">
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">Frutas disponibles</h2>
          <p className="mb-10 text-lg text-muted">Lo que están vendiendo ahora mismo los productores de Uberfruit.</p>
          {lista.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border p-7 text-muted">
              Todavía no hay fruta publicada. ¡Sé el primero en publicar la tuya!
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {lista.map((f) => (
                <div key={f.id} className="flex flex-col rounded-2xl border border-border bg-card p-6">
                  <h3 className="mb-1 text-xl font-bold">{f.fruta}</h3>
                  <p className="mb-1 text-2xl font-extrabold" style={{ color: principal }}>
                    {pesos.format(Number(f.precio_kilo))}
                    <span className="text-base font-semibold text-muted"> /kg</span>
                  </p>
                  <p className="mb-5 text-muted">
                    {Number(f.kilos)} kg disponibles · 📍 {f.municipio}
                  </p>
                  {f.whatsapp ? (
                    <a
                      href={linkWhatsapp(f.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ph-no-capture mt-auto rounded-full px-5 py-2 text-center font-semibold text-white transition hover:opacity-90"
                      style={{ background: secundario }}
                    >
                      Escribir por WhatsApp
                    </a>
                  ) : (
                    <a
                      href="/sign-in"
                      className="mt-auto rounded-full border border-border px-5 py-2 text-center font-semibold text-muted transition hover:text-foreground"
                    >
                      Inicia sesión para contactar
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="py-16">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Cómo funciona</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div key={paso.titulo} className="rounded-2xl border border-border bg-card p-7">
                <span
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-white"
                  style={{ background: degradado }}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="py-16">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Por qué usarlo</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.beneficios.map((b) => (
              <div key={b.titulo} className="rounded-2xl border border-border bg-card p-7">
                <h3 className="mb-2 text-xl font-semibold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Crear cuenta (en la Capa 2 se conecta el inicio de sesión con Google) */}
        <section id="crear-cuenta" className="scroll-mt-6 py-16">
          <div className="rounded-3xl border border-border bg-card p-8 text-center md:p-12">
            <span className="mb-4 block text-4xl">🔑</span>
            <h2 className="mb-4 text-2xl font-bold md:text-3xl" style={{ color: principal }}>
              {producto.crearCuenta.titulo}
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-muted">{producto.crearCuenta.texto}</p>
            <a
              href={destino}
              className="inline-block rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.03]"
              style={{ background: degradado }}
            >
              {user ? "Ir a mi cuenta" : producto.botonPrincipal}
            </a>
            {!user && (
              <p className="mt-5 text-sm text-muted">
                ¿Ya tienes cuenta?{" "}
                <a href="/sign-in" className="font-semibold underline" style={{ color: principal }}>
                  Inicia sesión
                </a>
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>
          © 2026 {producto.nombre}
        </span>
        <span>Hecho en NEXT</span>
      </footer>

      {/* Agente de voz (ElevenLabs): botón flotante para hacerle preguntas */}
      <AgenteVoz />
    </div>
  );
}
