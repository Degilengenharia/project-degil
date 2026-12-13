import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { AiOutlineWhatsApp } from "react-icons/ai"
import { BsCalendarCheck } from "react-icons/bs"

import { Header } from "@/components/Header"
import { SITE, whatsapp } from "@/lib/site"
import { getServicePage, servicePages } from "@/lib/services"

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getServicePage(params.slug)
  if (!page) return {}
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: `${SITE.url}/${page.slug}`,
      siteName: SITE.name,
      locale: "pt_BR",
      type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Degil Engenharia" }],
    },
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const page = getServicePage(params.slug)
  if (!page) notFound()

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      description: page.metaDescription,
      url: `${SITE.url}/${page.slug}`,
      provider: { "@id": `${SITE.url}/#empresa` },
      areaServed: SITE.cities.map((c) => ({ "@type": "City", name: `${c}, RS` })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section className="hero-bg text-white">
          <div className="mx-auto max-w-4xl px-5 pb-16 pt-14 lg:pb-20 lg:pt-20">
            <p className="inline-block rounded-sm bg-signal px-2.5 py-1 text-sm font-semibold text-ink">{page.tag}</p>
            <h1 className="display mt-5 text-[2.5rem] sm:text-6xl">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{page.lead}</p>
            {page.cta.schedule ? (
              <>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={SITE.scheduleUrl} target="_blank" rel="noopener" className="btn-signal">
                    <BsCalendarCheck aria-hidden /> {page.cta.label}
                  </a>
                  <a href={whatsapp(page.cta.message)} target="_blank" rel="noopener" className="btn-light">
                    <AiOutlineWhatsApp size={20} aria-hidden /> Falar no WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-white/75">Agendamento on-line em poucos minutos. Laudo pronto em até 24 horas.</p>
              </>
            ) : (
              <>
                <a href={whatsapp(page.cta.message)} target="_blank" rel="noopener" className="btn-signal mt-8">
                  <AiOutlineWhatsApp size={20} aria-hidden /> {page.cta.label}
                </a>
                <p className="mt-4 text-white/75">Mande fotos, vídeos e um relato do caso pelo WhatsApp. A primeira análise é gratuita e sem compromisso.</p>
              </>
            )}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-4xl gap-14 px-5 py-16 md:grid-cols-2">
            <div>
              <h2 className="display text-3xl text-navy sm:text-4xl">{page.whenTitle}</h2>
              <ul className="mt-6 space-y-3">
                {page.when.map((w) => (
                  <li key={w} className="flex gap-3 text-lg leading-relaxed">
                    <span className="mt-[0.6em] h-2 w-2 shrink-0 bg-signal" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="display text-3xl text-navy sm:text-4xl">{page.includesTitle}</h2>
              <ul className="mt-6 space-y-3">
                {page.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-lg leading-relaxed">
                    <span className="mt-[0.6em] h-2 w-2 shrink-0 bg-navy" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-3xl px-5 py-16">
            <h2 className="display text-3xl text-navy sm:text-4xl">Dúvidas frequentes</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {page.faq.map((f) => (
                <div key={f.q} className="py-5">
                  <h3 className="text-lg font-semibold text-ink">{f.q}</h3>
                  <p className="mt-2 leading-relaxed text-steel">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 rounded-md bg-navy p-8 text-white">
              <h2 className="display text-3xl">{page.closing?.title ?? "Conte o seu caso"}</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/80">
                {page.closing?.text ??
                  "Mande fotos, vídeos e um relato do que está acontecendo pelo WhatsApp. Quanto mais detalhe, melhor a avaliação. A primeira análise é gratuita e sem compromisso: dizemos o que o seu caso precisa e quanto custa."}
              </p>
              {page.cta.schedule ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={SITE.scheduleUrl} target="_blank" rel="noopener" className="btn-signal">
                    <BsCalendarCheck aria-hidden /> {page.cta.label}
                  </a>
                  <a href={whatsapp(page.cta.message)} target="_blank" rel="noopener" className="btn-light">
                    <AiOutlineWhatsApp size={20} aria-hidden /> Falar no WhatsApp
                  </a>
                </div>
              ) : (
                <a href={whatsapp(page.cta.message)} target="_blank" rel="noopener" className="btn-signal mt-6">
                  <AiOutlineWhatsApp size={20} aria-hidden /> {page.cta.label}
                </a>
              )}
            </div>
            {page.related && (
              <p className="mt-8 text-steel">
                Veja também:{" "}
                {page.related.map((r) => (
                  <Link key={r.href} href={r.href} className="font-semibold text-navy underline decoration-signal underline-offset-4">
                    {r.label}
                  </Link>
                ))}
              </p>
            )}
            <p className="mt-8 text-steel">
              Responsável técnico: {SITE.engineer}, engenheiro civil, {SITE.crea}. Atendemos {SITE.cities.join(", ")}.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
