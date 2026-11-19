import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { absoluteUrl, CONTACT, COVERAGE, LEGAL_NAME, SITE_NAME } from "@/lib/site";

const title = "Servicios de limpieza en Ambato | ASOSERLID";
const description =
  "ASOSERLID ofrece limpieza profesional en Ambato para casas, oficinas, edificios y centros de salud. Solicita una cotización por WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "es_EC",
    type: "website",
    images: [{ url: "/fondo-inicio.jpg", alt: "Equipo de limpieza profesional ASOSERLID" }],
  },
};

// Negocio de área de servicio: se atiende en las instalaciones del cliente,
// por eso no se publica una dirección física en los datos estructurados.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": absoluteUrl("/#organizacion"),
      name: SITE_NAME,
      legalName: LEGAL_NAME,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/logo2.png"),
      image: absoluteUrl("/fondo-inicio.jpg"),
      description,
      telephone: CONTACT.phoneTel,
      email: CONTACT.email,
      foundingDate: "2015-09-15",
      areaServed: { "@type": "City", name: COVERAGE.city },
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#sitio"),
      url: absoluteUrl("/"),
      name: SITE_NAME,
      inLanguage: "es-EC",
      publisher: { "@id": absoluteUrl("/#organizacion") },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeClient />
    </>
  );
}
