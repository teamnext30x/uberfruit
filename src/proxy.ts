// El "portero" de Uberfruit: revisa en cada visita si la persona ya inició sesión (WorkOS AuthKit).
import { authkitProxy } from "@workos-inc/authkit-nextjs";

export default authkitProxy();

// Corre en todas las páginas, menos en los archivos de diseño e imágenes.
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
