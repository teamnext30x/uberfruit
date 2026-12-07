// Botón "Crear mi cuenta": lleva a la pantalla de registro de WorkOS.
import { getSignUpUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

export async function GET() {
  redirect(await getSignUpUrl());
}
