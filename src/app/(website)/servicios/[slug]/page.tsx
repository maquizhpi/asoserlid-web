import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { getServicePage, servicePages, servicePath } from "@/data/servicePages";
import { absoluteUrl, CONTACT, COVERAGE, SITE_NAME, whatsappUrl } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  const path = servicePath(page.slug);
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: path,
      siteName: SITE_NAME,
      locale: "es_EC",
      type: "website",
      images: [{ url: page.image.src, alt: page.image.alt }],
    },
  };
}

export default async function ServicePageRoute({ params }: { params: Params }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return notFound();

  const waHref = whatsappUrl(page.whatsappMessage);
  const otherPages = servicePages.filter((item) => item.slug !== page.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.h1,
        serviceType: page.shortLabel,
        description: page.metaDescription,
        url: absoluteUrl(servicePath(page.slug)),
        image: absoluteUrl(page.image.src),
        provider: { "@id": absoluteUrl("/#organizacion") },
        areaServed: { "@type": "City", name: COVERAGE.city },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: page.shortLabel, item: absoluteUrl(servicePath(page.slug)) },
        ],
      },
    ],
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="border-b border-slate-200 bg-slate-50 px-4 py-10 sm:py-14">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <nav aria-label="Ruta de navegación" className="text-sm text-slate-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="font-semibold text-[#218F93] hover:text-[#173C61]">Inicio</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#servicios" className="font-semibold text-[#218F93] hover:text-[#173C61]">Servicios</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{page.shortLabel}</li>
              </ol>
            </nav>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#173C61] sm:text-5xl">{page.h1}</h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{page.intro}</p>
            <p className="mt-3 text-sm font-semibold text-slate-600">
              Cobertura: <span className="text-[#173C61]">{COVERAGE.label}</span>
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="whatsapp"
                data-page={page.slug}
                className="inline-flex items-center justify-center rounded-md bg-[#25D366] px-6 py-3 font-bold text-slate-950 shadow-sm transition hover:bg-[#1ebe5a]"
              >
                {page.ctaLabel}
              </a>
              <a
                href="#cotizar"
                className="inline-flex items-center justify-center rounded-md border border-[#173C61] px-6 py-3 font-bold text-[#173C61] transition hover:bg-[#173C61] hover:text-white"
              >
                Usar el formulario
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <Image
              src={page.image.src}
              alt={page.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#173C61] sm:text-3xl">{page.includesTitle}</h2>
            <ul className="mt-5 grid gap-3 text-slate-700">
              {page.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#33C3C9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              {page.includesNote}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#173C61] sm:text-3xl">{page.audienceTitle}</h2>
            <ul className="mt-5 grid gap-3 text-slate-700">
              {page.audience.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#173C61]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {page.extraSections.map((section) => (
              <div key={section.title} className="mt-8">
                <h2 className="text-2xl font-bold tracking-tight text-[#173C61]">{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 leading-relaxed text-slate-700">{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cotizar" className="scroll-mt-24 border-t border-slate-200 bg-slate-50 px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg bg-[#173C61] p-6 text-white">
            <h2 className="text-2xl font-bold text-white">{page.quoteTitle}</h2>
            <ul className="mt-5 grid list-disc gap-2 pl-5 text-white/90">
              {page.quoteData.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 rounded-md border border-white/20 bg-white/10 p-4 text-sm text-white/90">
              Con estos datos coordinamos la visita de un técnico, que revisa el espacio y define el alcance y la cotización final.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="whatsapp"
              data-page={page.slug}
              className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#25D366] px-5 py-3 text-center font-bold text-slate-950 hover:bg-white"
            >
              {page.ctaLabel}
            </a>
            <p className="mt-4 text-sm text-white/85">
              También puedes llamar al{" "}
              <a href={`tel:${CONTACT.phoneTel}`} className="font-semibold text-white underline underline-offset-2">
                {CONTACT.phoneDisplay}
              </a>
              . Cobertura: {COVERAGE.label}.
            </p>
          </div>
          <ContactForm defaultService={page.formService} />
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold text-[#173C61]">Otros servicios de limpieza en Ambato</h2>
          <ul className="mt-4 flex flex-col gap-3 sm:flex-row">
            {otherPages.map((item) => (
              <li key={item.slug}>
                <Link
                  href={servicePath(item.slug)}
                  className="inline-flex rounded-md border border-slate-200 px-4 py-3 font-semibold text-[#173C61] hover:border-[#218F93] hover:text-[#218F93]"
                >
                  {item.shortLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#servicios"
                className="inline-flex rounded-md border border-slate-200 px-4 py-3 font-semibold text-[#173C61] hover:border-[#218F93] hover:text-[#218F93]"
              >
                Ver todos los servicios
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
