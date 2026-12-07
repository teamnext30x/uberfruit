// Botón "Iniciar sesión": lleva a la pantalla de entrada de WorkOS.
import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

export async function GET() {
  redirect(await getSignInUrl());
}
