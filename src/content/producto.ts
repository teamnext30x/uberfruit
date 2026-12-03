// Contenido de la landing. En la Capa 1, Claude cambia este archivo con la información de tu FICHA.md.
// Puedes pedirle cambios con tus palabras: "cambia el título", "agrega un paso", "usa colores más alegres".

export const producto = {
  nombre: "Uberfruit",
  // Frase del proyecto: ¿Qué es? → ¿Para quién? → ¿Qué soluciona?
  titulo: "Del campo a tu negocio: compra y vende fruta sin intermediarios",
  subtitulo:
    "Uberfruit conecta a agricultores y campesinos que tienen cosecha para vender con distribuidores y tiendas de barrio que buscan buenos proveedores de fruta.",
  botonPrincipal: "Crear mi cuenta gratis",
  botonCuenta: "Crear mi cuenta",
  // Sección "Crear cuenta": por ahora avisa que viene pronto. En la Capa 2 se conecta el inicio de sesión con Google.
  crearCuenta: {
    titulo: "¡Muy pronto podrás crear tu cuenta con Google!",
    texto:
      "Con tu cuenta vas a poder publicar tu fruta y avisar cuando algo te interese. Estamos terminando los últimos detalles.",
  },
  pasos: [
    {
      titulo: "Publica tu fruta",
      texto: "Cuenta qué fruta tienes, cuántos kilos, el precio por kilo y de qué municipio es.",
    },
    {
      titulo: "Toca \"Me interesa\"",
      texto: "Distribuidores y tiendas ven la lista y avisan qué fruta quieren y cuántos kilos.",
    },
    {
      titulo: "Hagan el trato",
      texto: "El vendedor recibe la solicitud y se ponen de acuerdo directo por WhatsApp.",
    },
  ],
  beneficios: [
    {
      titulo: "Vende tu cosecha",
      texto: "Los campesinos llegan a más compradores sin depender de un solo intermediario.",
    },
    {
      titulo: "Encuentra proveedores",
      texto: "Distribuidores y tiendas de barrio encuentran fruta fresca y directa del campo.",
    },
    {
      titulo: "Gratis y sencillo",
      texto: "Entras con tu cuenta de Google y publicas en un minuto, desde el celular.",
    },
  ],
  // Colores de la marca Uberfruit: verde hoja y naranja mandarina.
  colores: {
    principal: "#2E7D32",
    secundario: "#FF8F00",
  },
};
