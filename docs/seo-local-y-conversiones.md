# SEO local y conversiones

## Páginas indexables

| Ruta | Archivo |
| --- | --- |
| `/` | `src/app/(website)/page.tsx` (UI en `src/components/HomeClient.tsx`) |
| `/servicios/limpieza-de-casas-ambato` | `src/app/(website)/servicios/[slug]/page.tsx` + `src/data/servicePages.ts` |
| `/servicios/limpieza-de-oficinas-ambato` | idem |
| `/servicios/limpieza-hospitalaria-ambato` | idem |

- Dominio, teléfonos, cobertura y mensaje de WhatsApp de la portada: `src/lib/site.ts`.
- Textos, fotos y mensajes de WhatsApp de cada servicio: `src/data/servicePages.ts`.
- Para añadir otra página de servicio, agrega un objeto a `servicePages`; la ruta, el sitemap y el enlace desde su tarjeta se generan solos.
- `robots.txt` y `sitemap.xml` se generan en `src/app/robots.ts` y `src/app/sitemap.ts`.

## Medir conversiones (no hay analítica instalada)

Todos los botones de WhatsApp llevan `data-cta="whatsapp"` y `data-page="<página>"`
(`inicio`, `inicio-contacto` o el slug del servicio). No contienen datos personales.

Cuando se instale una herramienta de analítica (por ejemplo, Google Analytics 4 con Google Tag Manager):

1. **Clics de WhatsApp por página**: crea un activador de clic en enlaces con la condición
   `Click Element` coincide con el selector CSS `[data-cta="whatsapp"]` y envía el evento
   `whatsapp_click` con el parámetro `cta_page` = atributo `data-page`.
2. **Envíos exitosos del formulario**: registra un evento `generate_lead` en `ContactForm`
   justo después de `setStatus("ok")` (`src/components/ContactForm.tsx`), enviando solo el
   tipo de servicio y la ruta. Nunca envíes nombre, email, teléfono ni el mensaje.
3. Si se agrega un script externo, actualiza la `Content-Security-Policy` de `next.config.ts`
   (`script-src` y `connect-src`) para permitir su dominio.
4. Verifica en el modo de vista previa de la herramienta que cada clic registre el valor
   correcto de `data-page`, y marca `whatsapp_click` y `generate_lead` como conversiones.

Mientras tanto, se puede contar manualmente: los mensajes de WhatsApp llegan con un texto
precargado distinto por página, así que el texto inicial indica desde qué página escribió el cliente.
