// Página privada: solo se ve con la sesión iniciada. Si no, WorkOS manda a la persona a iniciar sesión.
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { connection } from "next/server";
import { producto } from "@/content/producto";

// Página privada: revisa la sesión en cada visita.
export const instant = false;

export default async function MiCuenta() {
  await connection(); // se arma en cada visita, con la sesión de quien entra
  const { user } = await withAuth({ ensureSignedIn: true });
  const { principal, secundario } = producto.colores;
  const nombre = user.firstName || user.email.split("@")[0];

  async function cerrarSesion() {
    "use server";
    const inicio = new URL(process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI ?? "http://localhost:3000").origin;
    await signOut({ returnTo: inicio + "/" });
  }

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
        <h1 className="mb-3 text-3xl font-extrabold md:text-4xl">¡Hola, {nombre}! 👋</h1>
        <p className="mb-10 text-lg text-muted">
          Esta es tu cuenta de Uberfruit. Desde aquí vas a publicar tu fruta y ver a qué le diste &quot;Me interesa&quot;.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-7">
            <span className="mb-3 block text-3xl">🧺</span>
            <h2 className="mb-2 text-xl font-semibold" style={{ color: principal }}>
              Mis publicaciones
            </h2>
            <p className="text-muted">Muy pronto podrás publicar tu fruta aquí.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7">
            <span className="mb-3 block text-3xl">🙋</span>
            <h2 className="mb-2 text-xl font-semibold" style={{ color: secundario }}>
              Mis solicitudes
            </h2>
            <p className="text-muted">Aquí verás las frutas a las que les diste &quot;Me interesa&quot;.</p>
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">Entraste como {user.email}</p>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
