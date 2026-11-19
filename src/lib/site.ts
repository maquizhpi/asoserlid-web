// Configuración pública compartida del sitio (dominio, contacto y cobertura).
// Cambia aquí el número o el dominio y se actualiza en toda la web.

export const SITE_URL = "https://www.asoserlid.com";
export const SITE_NAME = "ASOSERLID";
export const LEGAL_NAME = "Asociación de Servicios de Limpieza DURACLEAN Limpio Duradero - ASOSERLID";

export const CONTACT = {
  phoneDisplay: "099 889 4744",
  phoneTel: "+593998894744",
  whatsappBase: "https://wa.me/593998894744",
  landlineDisplay: "03 241 1217",
  landlineTel: "+59332411217",
  email: "asoserlid@outlook.es",
  address: "Barcelona y Madrid, Ambato",
};

// Solo ciudades con cobertura confirmada.
export const COVERAGE = {
  city: "Ambato",
  region: "Tungurahua",
  label: "Ambato, Tungurahua",
};

export const HOME_WHATSAPP_MESSAGE =
  "Hola ASOSERLID, necesito una cotización de limpieza en Ambato. El tipo de espacio es ___ y queda en el sector ___.";

export function whatsappUrl(message: string) {
  return `${CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
